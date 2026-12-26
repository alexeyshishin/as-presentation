import assert from 'node:assert/strict'
import { execFile, spawn } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import { after, before, test } from 'node:test'
import { setTimeout as sleep } from 'node:timers/promises'
import { fileURLToPath } from 'node:url'
import { promisify, stripVTControlCharacters } from 'node:util'
import { chromium } from 'playwright-chromium'

const root = fileURLToPath(new URL('..', import.meta.url))
const themeDir = join(root, 'theme')
const slidevBin = join(root, 'node_modules/@slidev/cli/bin/slidev.mjs')
const pageOptions = { viewport: { width: 960, height: 540 }, permissions: ['screen-wake-lock'] }
const run = promisify(execFile)
const deckReports = new Map()
const googleFontHosts = ['fonts.googleapis.com', 'fonts.gstatic.com']
const mimeTypes = {
  '.css': 'text/css',
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

let browser
let readmeDeckDir
let readmeDeck

before(async () => {
  browser = await chromium.launch()
  readmeDeckDir = realpathSync(mkdtempSync(join(tmpdir(), 'as-readme-')))
  readmeDeck = join(readmeDeckDir, 'slides.md')
  writeFileSync(readmeDeck, extractReadmeDeck())
})

after(async () => {
  await browser.close()
  rmSync(readmeDeckDir, { recursive: true, force: true })
})

function extractReadmeDeck() {
  const readme = readFileSync(join(themeDir, 'README.md'), 'utf8')
  const [, deck] = readme.match(/^````md\n([\s\S]*?)^````$/m)
  return deck.replace('theme: ../../theme', `theme: ${JSON.stringify(themeDir)}`)
}

function findDecks() {
  const presentationsDir = join(root, 'presentations')
  const presentations = readdirSync(presentationsDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(join(presentationsDir, entry.name, 'slides.md')))
    .map(entry => entry.name)
    .sort()
    .map(name => `presentations/${name}/slides.md`)
  return ['theme/example.md', ...presentations]
}

function listen(server) {
  return new Promise(resolve => server.listen(0, 'localhost', () => resolve(server.address().port)))
}

function close(server) {
  return new Promise(resolve => server.close(resolve))
}

async function findFreePort() {
  const probe = createServer()
  const port = await listen(probe)
  await close(probe)
  return port
}

async function waitUntilServing(url, child, log) {
  const deadline = Date.now() + 90_000
  while (Date.now() < deadline && child.exitCode === null) {
    if (await fetch(url).then(response => response.ok, () => false))
      return
    await sleep(300)
  }
  throw new Error(`Slidev did not start:\n${log()}`)
}

async function stopProcess(child, exited) {
  const forceKill = setTimeout(() => child.kill('SIGKILL'), 5_000)
  child.kill()
  await exited
  clearTimeout(forceKill)
}

async function startDevServer(entry) {
  const port = await findFreePort()
  const child = spawn(process.execPath, [slidevBin, entry, '--port', String(port)], { cwd: root, stdio: 'pipe' })
  const exited = new Promise(resolve => child.once('exit', resolve))
  let output = ''
  for (const stream of [child.stdout, child.stderr])
    stream.on('data', chunk => output += chunk)
  const server = {
    url: `http://localhost:${port}`,
    log: () => stripVTControlCharacters(output),
    stop: () => stopProcess(child, exited),
  }
  try {
    await waitUntilServing(server.url, child, server.log)
  }
  catch (error) {
    await server.stop()
    throw error
  }
  return server
}

async function openSlide(page, baseUrl, no) {
  await page.goto(`${baseUrl}/${no}?print=true`, { waitUntil: 'networkidle' })
  const layout = page.locator(`[data-slidev-no="${no}"] .slidev-layout`)
  await layout.waitFor({ timeout: 15_000 })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForFunction(() => [...document.images].every(image => image.complete))
  await layout.evaluate(waitForDiagrams)
  return layout
}

async function waitForDiagrams(layout) {
  const isDrawn = diagram => diagram.shadowRoot?.querySelector('svg')
  const deadline = Date.now() + 10_000
  while (![...layout.querySelectorAll('.mermaid')].every(isDrawn) && Date.now() < deadline)
    await new Promise(resolve => setTimeout(resolve, 100))
}

async function warmUpDeck(baseUrl) {
  const page = await browser.newPage(pageOptions)
  try {
    await page.goto(`${baseUrl}/1?print=true`, { waitUntil: 'networkidle' })
    const total = await page.waitForFunction(() => window.__slidev__?.nav.total).then(handle => handle.jsonValue())
    for (let no = 1; no <= total; no++)
      await openSlide(page, baseUrl, no).catch(() => {})
    return total
  }
  finally {
    await page.close()
  }
}

function inspectLayout(layout) {
  const bounds = layout.getBoundingClientRect()
  const isOutside = rect => rect.width > 0 && rect.height > 0 && (
    rect.left < bounds.left - 1 || rect.top < bounds.top - 1
    || rect.right > bounds.right + 1 || rect.bottom > bounds.bottom + 1
  )
  const isIgnored = element => element.closest('[aria-hidden="true"], .katex-mathml') !== null
    || getComputedStyle(element).visibility === 'hidden'
  const isClipping = element => element instanceof HTMLElement
    && getComputedStyle(element).overflow !== 'visible'
    && (element.scrollWidth > element.clientWidth + 1 || element.scrollHeight > element.clientHeight + 1)
  const describe = element => `<${element.localName}> "${element.textContent.trim().slice(0, 40)}"`
  const textNodes = () => {
    const walker = document.createTreeWalker(layout, NodeFilter.SHOW_TEXT)
    const nodes = []
    while (walker.nextNode())
      nodes.push(walker.currentNode)
    return nodes.filter(node => node.textContent.trim() && !isIgnored(node.parentElement))
  }
  const hasTextOutside = (node) => {
    const range = document.createRange()
    range.selectNodeContents(node)
    return [...range.getClientRects()].some(isOutside)
  }
  const elements = [...layout.querySelectorAll('*')].filter(element => !isIgnored(element))
  const diagrams = [...layout.querySelectorAll('.mermaid')].map(diagram => diagram.shadowRoot?.querySelector('svg'))
  const pageNumber = layout.closest('.slidev-page').querySelector('.as-page-number')
  return {
    classes: [...layout.classList],
    pageNumber: pageNumber && getComputedStyle(pageNumber).display !== 'none' ? pageNumber.textContent : null,
    problems: [
      ...elements.filter(element => isOutside(element.getBoundingClientRect())).map(element => `outside slide: ${describe(element)}`),
      ...textNodes().filter(hasTextOutside).map(node => `text outside slide: "${node.textContent.trim().slice(0, 40)}"`),
      ...elements.filter(isClipping).map(element => `clipped content: ${describe(element)}`),
      ...[...layout.querySelectorAll('img')].filter(image => !image.naturalWidth).map(image => `broken image: ${image.getAttribute('src')}`),
      ...diagrams.filter(svg => !svg).map(() => 'diagram was not drawn'),
      ...diagrams.filter(svg => svg && isOutside(svg.getBoundingClientRect())).map(() => 'diagram outside slide'),
    ],
  }
}

function watchPage(page, report, currentSlide) {
  const addProblem = text => report.problems.push(`slide ${currentSlide()}: ${text}`)
  page.on('pageerror', error => addProblem(`page error: ${error.message}`))
  page.on('console', (message) => {
    const text = message.text()
    if (message.type() === 'error' || /Failed to resolve (component|directive)|Parse error|Lexical error|UnknownDiagramError/.test(text))
      addProblem(`console ${message.type()}: ${text.slice(0, 200)}`)
  })
  page.on('request', (request) => {
    if (googleFontHosts.includes(new URL(request.url()).hostname))
      report.googleRequests.push(request.url())
  })
}

async function inspectSlides(baseUrl, total, probe) {
  const report = { slideCount: total, slides: [], problems: [], googleRequests: [], montserratLoaded: false }
  const page = await browser.newPage(pageOptions)
  let currentSlide = 1
  watchPage(page, report, () => currentSlide)
  try {
    for (currentSlide = 1; currentSlide <= total; currentSlide++) {
      try {
        const layout = await openSlide(page, baseUrl, currentSlide)
        const slide = await layout.evaluate(inspectLayout)
        report.problems.push(...slide.problems.map(problem => `slide ${currentSlide}: ${problem}`))
        report.slides.push({ ...slide, probed: probe && await layout.evaluate(probe) })
        report.montserratLoaded ||= await page.evaluate(() => [...document.fonts]
          .some(font => font.family.includes('Montserrat') && font.status === 'loaded'))
      }
      catch (error) {
        report.problems.push(`slide ${currentSlide}: did not render: ${error.message.split('\n')[0]}`)
      }
    }
    return report
  }
  finally {
    await page.close()
  }
}

function findServerProblems(log) {
  return [
    ...[...log.matchAll(/Unknown layout "([^"]+)"/g)].map(([, name]) => `server: unknown layout "${name}"`),
    ...log.split('\n').filter(line => /Internal server error|Pre-transform error/.test(line)).map(line => `server: ${line.trim()}`),
  ]
}

async function checkDeck(entry, probe) {
  const server = await startDevServer(entry)
  try {
    const total = await warmUpDeck(server.url)
    const report = await inspectSlides(server.url, total, probe)
    report.problems.push(...findServerProblems(server.log()))
    return report
  }
  finally {
    await server.stop()
  }
}

function reportFor(entry) {
  if (!deckReports.has(entry))
    deckReports.set(entry, checkDeck(entry))
  return deckReports.get(entry)
}

async function withTempDir(use) {
  const dir = realpathSync(mkdtempSync(join(tmpdir(), 'as-deck-')))
  try {
    return await use(dir)
  }
  finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

function checkTempDeck({ headmatter = [], body, assets = {}, probe }) {
  return withTempDir((dir) => {
    const entry = join(dir, 'slides.md')
    mkdirSync(join(dir, 'public'))
    for (const [name, content] of Object.entries(assets))
      writeFileSync(join(dir, 'public', name), content)
    writeFileSync(entry, ['---', `theme: ${JSON.stringify(themeDir)}`, ...headmatter, '---', '', body, ''].join('\n'))
    return checkDeck(entry, probe)
  })
}

function assertReported(report, pattern) {
  assert.ok(report.problems.some(problem => pattern.test(problem)), `expected ${pattern} in ${JSON.stringify(report.problems, null, 2)}`)
}

function probeStyles(layout) {
  const title = layout.querySelector('h1')
  const accent = title?.querySelector('em')
  const style = (selector, pseudo) => {
    const element = layout.querySelector(selector)
    return element && getComputedStyle(element, pseudo)
  }
  const marker = (item) => {
    const before = getComputedStyle(item, '::before').content
    return before === 'none' ? getComputedStyle(item).listStyleType : before
  }
  const image = layout.querySelector('.as-side-image img')
  return {
    accent: accent && {
      ratio: (Number.parseFloat(getComputedStyle(accent).fontSize) / Number.parseFloat(getComputedStyle(title).fontSize)).toFixed(3),
      color: getComputedStyle(accent).color,
      style: getComputedStyle(accent).fontStyle,
    },
    titleHeight: title?.offsetHeight,
    calloutAlign: style('blockquote')?.textAlign,
    calloutHeight: layout.querySelector('blockquote')?.offsetHeight,
    markers: [...layout.querySelectorAll('li')].map(marker),
    codeBackground: style('.slidev-code-wrapper')?.backgroundColor,
    codeDots: style('.slidev-code-wrapper', '::before')?.boxShadow,
    codeFontSize: style('.slidev-code')?.fontSize,
    imageBelowTitle: image && image.getBoundingClientRect().top >= title.getBoundingClientRect().bottom,
  }
}

function serveBuild(dir, base) {
  return createServer((request, response) => {
    const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
    let file = path.startsWith(base) ? join(dir, path.slice(base.length)) : null
    if (file && !extname(file))
      file = join(dir, 'index.html')
    if (!file || !existsSync(file) || !statSync(file).isFile()) {
      response.writeHead(404).end()
      return
    }
    response.writeHead(200, { 'content-type': mimeTypes[extname(file)] ?? 'application/octet-stream' }).end(readFileSync(file))
  })
}

for (const entry of findDecks()) {
  test(`${entry} renders without problems`, async () => {
    const report = await reportFor(entry)
    assert.deepEqual(report.problems, [])
    assert.equal(report.slides.length, report.slideCount)
    assert.ok(report.montserratLoaded, 'Montserrat is not loaded')
    assert.deepEqual(report.googleRequests, [])
  })
}

test('the example shows every layout, with one cover and one end, both with a photo', async () => {
  const { slides } = await reportFor('theme/example.md')
  const layouts = readdirSync(join(themeDir, 'layouts')).map(file => file.replace('.vue', ''))
  for (const layout of layouts)
    assert.ok(slides.some(slide => slide.classes.includes(layout)), `no ${layout} slide`)
  for (const layout of ['cover', 'end']) {
    const photoStates = slides.filter(slide => slide.classes.includes(layout)).map(slide => slide.classes.includes('has-photo'))
    assert.deepEqual(photoStates, [true], `${layout} slides`)
  }
})

test('cover and end render without a photo', async () => {
  const report = await checkTempDeck({
    body: ['# Обложка', '', '## Имя Фамилия', '', '---', 'layout: end', '---', '', '# Спасибо!', '', '## Имя Фамилия'].join('\n'),
  })
  assert.deepEqual(report.problems, [])
  assert.deepEqual(report.slides.map(slide => slide.classes.includes('has-photo')), [false, false])
})

test('markdown conventions are styled as documented', async () => {
  const report = await checkTempDeck({
    headmatter: ['layout: section'],
    assets: { 'picture.svg': readFileSync(join(themeDir, 'public/picture.svg'), 'utf8') },
    probe: probeStyles,
    body: [
      '# *Шаг 1* Акцент в начале',
      '---', '---', '# Акцент *в середине* заголовка', '', '> Одна строка',
      '---', '---', '# Акцент в *конце*', '', '> **Цель:** границы \\', '> **Вопрос:** кто',
      '---', 'class: arrows', '---', '# Список', '', '- первый', '  - вложенный', '', 'Дальше', '', '1. номер',
      '---', '---', '# Обычный список', '', '- пункт',
      '---', '---', '# Код', '', '```yaml', 'name: example', '```',
      '---', 'layout: image-right', 'image: /picture.svg', '---', '# Очень длинный заголовок, который обязательно переносится на *вторую* строку', '', '> Мысль',
    ].join('\n'),
  })
  assert.deepEqual(report.problems, [])
  const [section, centered, twoLineCallout, arrows, bullets, code, image] = report.slides.map(slide => slide.probed)
  const accent = { ratio: '1.333', color: 'rgb(60, 120, 216)', style: 'normal' }
  for (const slide of [section, centered, twoLineCallout, image])
    assert.deepEqual(slide.accent, accent)
  assert.equal(centered.calloutAlign, 'center')
  assert.equal(centered.calloutHeight, 108)
  assert.equal(twoLineCallout.calloutAlign, 'center')
  assert.equal(twoLineCallout.calloutHeight, 143)
  assert.equal(image.calloutAlign, 'center')
  assert.deepEqual(arrows.markers, ['"> "', 'circle', 'decimal'])
  assert.deepEqual(bullets.markers, ['disc'])
  assert.equal(code.codeBackground, 'rgb(45, 45, 45)')
  assert.notEqual(code.codeDots, 'none')
  assert.equal(code.codeFontSize, '16px')
  assert.ok(image.titleHeight > 90, 'long title did not wrap')
  assert.ok(image.imageBelowTitle, 'image overlaps the title')
})

test('content that leaves the slide is reported', async () => {
  const items = Array.from({ length: 16 }, (_, index) => `- пункт ${index + 1}`)
  const report = await checkTempDeck({
    body: ['# Много пунктов', '', ...items, '', '---', '', '# Длинная строка', '', '```text', 'x'.repeat(200), '```'].join('\n'),
  })
  assertReported(report, /^slide 1: .*outside slide/)
  assertReported(report, /^slide 2: .*(outside slide|clipped content)/)
})

test('an unknown layout is reported', async () => {
  const report = await checkTempDeck({ body: ['# Обложка', '', '---', 'layout: nope', '---', '', '# Слайд'].join('\n') })
  assertReported(report, /unknown layout "nope"/)
})

test('an unknown component is reported', async () => {
  const report = await checkTempDeck({ body: ['# Обложка', '', '<NoSuchWidget />'].join('\n') })
  assertReported(report, /Failed to resolve component: NoSuchWidget/)
})

test('a broken image is reported', async () => {
  const report = await checkTempDeck({ headmatter: ['layout: image-right', 'image: /missing.png'], body: '# Картинка' })
  assertReported(report, /broken image: \/missing\.png/)
})

test('a tall diagram is scaled down to fit the slide', async () => {
  const chain = Array.from({ length: 12 }, (_, index) => `  n${index} --> n${index + 1}`)
  const report = await checkTempDeck({
    headmatter: ['layout: diagram'],
    body: ['# Высокая *схема*', '', '```mermaid', 'flowchart TB', ...chain, '```'].join('\n'),
  })
  assert.deepEqual(report.problems, [])
})

test('a diagram with a syntax error is reported', async () => {
  const report = await checkTempDeck({ body: ['# Обложка', '', '```mermaid', 'flowchart TB', '  a --> [', '```'].join('\n') })
  assertReported(report, /Parse error|Lexical error/)
})

test('a browser error is reported', async () => {
  const report = await checkTempDeck({ body: ['# Обложка', '', '<div>{{ missing.value }}</div>'].join('\n') })
  assertReported(report, /(page error|console \w+): .*reading 'value'/)
})

for (const enabled of [true, false]) {
  test(`page numbers ${enabled ? 'show everywhere except the cover' : 'are hidden when turned off'}`, async () => {
    const report = await checkTempDeck({
      headmatter: ['themeConfig:', `  pageNumbers: ${enabled}`],
      body: ['# Обложка', '', '---', '', '# Слайд'].join('\n'),
    })
    assert.deepEqual(report.problems, [])
    assert.deepEqual(report.slides.map(slide => slide.pageNumber), [null, enabled ? '2' : null])
  })
}

test('the README deck renders without problems', async () => {
  const report = await reportFor(readmeDeck)
  assert.deepEqual(report.problems, [])
})

test('the README deck build keeps layout images reachable under a base path', async () => {
  const { slideCount } = await reportFor(readmeDeck)
  await withTempDir(async (dir) => {
    const out = join(dir, 'dist')
    await run(process.execPath, [slidevBin, 'build', readmeDeck, '--base', '/x/', '--out', out], { cwd: root, maxBuffer: 2 ** 26 })
    assert.ok(existsSync(join(out, 'theme/picture.svg')), 'theme/picture.svg is missing from the build')
    const server = serveBuild(out, '/x/')
    const url = `http://localhost:${await listen(server)}/x`
    const page = await browser.newPage(pageOptions)
    const imageResponses = []
    page.on('response', (response) => {
      if (response.url().endsWith('.svg'))
        imageResponses.push(`${response.status()} ${new URL(response.url()).pathname}`)
    })
    try {
      let sideImages = 0
      for (let no = 1; no <= slideCount; no++) {
        const layout = await openSlide(page, url, no)
        for (const image of await layout.locator('.as-side-image img').all()) {
          assert.ok(await image.evaluate(element => element.naturalWidth > 0), 'layout image did not load')
          sideImages++
        }
      }
      assert.ok(sideImages > 0, 'the README deck has no layout image')
      assert.ok(imageResponses.includes('200 /x/theme/picture.svg'), JSON.stringify(imageResponses))
    }
    finally {
      await page.close()
      server.closeAllConnections()
      await close(server)
    }
  })
})

test('the README deck exports to PDF with every slide and embedded Montserrat', async () => {
  const { slideCount } = await reportFor(readmeDeck)
  await withTempDir(async (dir) => {
    const pdf = join(dir, 'deck.pdf')
    await run(process.execPath, [slidevBin, 'export', readmeDeck, '--output', pdf], { cwd: root, maxBuffer: 2 ** 26 })
    const { stdout: info } = await run('pdfinfo', [pdf])
    const { stdout: fonts } = await run('pdffonts', [pdf])
    assert.equal(Number(info.match(/^Pages:\s+(\d+)/m)[1]), slideCount)
    assert.match(fonts, /Montserrat/)
  })
})
