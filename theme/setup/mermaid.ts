import { defineMermaidSetup } from '@slidev/types'

const fontFamily = 'Montserrat'
const labelFonts = ['500 20px Montserrat', '700 20px Montserrat']
const labelSample = 'Aa Яя'

const nodeStyle = (name: string, fill: string, text: string) => `
  .${name} > :is(rect, path, polygon, circle, ellipse, g) { fill: ${fill} !important; stroke: ${fill} !important; }
  .${name} :is(.nodeLabel, .nodeLabel *) { color: ${text} !important; fill: ${text} !important; }
`

const themeCSS = `
  .nodeLabel { font-weight: 700; }
  .edgeLabel { font-weight: 500; }
  .node > rect { rx: 12px; ry: 12px; }
  ${nodeStyle('dark', '#0b4884', '#fff')}
  ${nodeStyle('accent', '#3c78d8', '#fff')}
  ${nodeStyle('muted', '#6b7785', '#fff')}
`

export default defineMermaidSetup(async () => {
  await Promise.all(labelFonts.map(font => document.fonts.load(font, labelSample)))
  return {
    theme: 'base',
    fontFamily,
    themeCSS,
    themeVariables: {
      fontFamily,
      fontSize: '20px',
      primaryColor: '#e9f1ff',
      primaryBorderColor: '#3c78d8',
      primaryTextColor: '#44546a',
      lineColor: '#44546a',
      textColor: '#44546a',
      edgeLabelBackground: '#ffffff',
      clusterBkg: '#f6f9ff',
      clusterBorder: '#a9c4f3',
      useGradient: false,
      dropShadow: 'none',
    },
    flowchart: { curve: 'linear', nodeSpacing: 60, rankSpacing: 60, padding: 20, wrappingWidth: 320 },
  }
})
