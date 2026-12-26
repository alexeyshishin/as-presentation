# slidev theme

🇷🇺 [Русская версия](README_RUS.md)

Shared Slidev theme for the presentations in this repository. All commands and paths below are relative to the repository root.
The finished presentations are listed in the [root README](../README.md).

## Quick start

A sample presentation, file `presentations/01.my-talk-26-12-2026/slides.md`:

````md
---
theme: ../../theme
title: My presentation
photo: /theme/photo.svg
themeConfig:
  pageNumbers: true
---

# My presentation

## First Last

**Position** at Company

---
layout: section
---

# *Step 1* First topic

---

# A regular *slide*

Text with **important words**:

- first item
- second item

> The main idea of the slide

---
layout: image-right
image: /theme/picture.svg
---

# Text and *picture*

A short explanation next to the picture.

---
layout: diagram
---

# *Diagram*

```mermaid
flowchart LR
  a[Start]:::dark --> b[Middle]:::accent --> c[End]
```

---
layout: end
photo: /theme/photo.svg
---

# How to find me?

**tg**: @username

## First Last
````

To run it, you need Node >= 22.22:

```sh
npm install
mkdir -p presentations/01.my-talk-26-12-2026
npm run dev:deck -- presentations/01.my-talk-26-12-2026/slides.md --open
```

Before the last command, save the sample above to `slides.md` in that folder. The placeholders `/theme/photo.svg` and `/theme/picture.svg`
ship with the theme; put your own pictures in `public/` next to `slides.md`.
For PDF export and tests, install the browser once: `npx playwright install chromium`.

## Commands

| Command | What it does |
|---------|--------------|
| `npm run dev` | theme demo |
| `npm run dev:deck -- presentations/<folder>/slides.md` | a presentation |
| `npm run export -- presentations/<folder>/slides.md --output presentations/<folder>/slides.pdf` | export to PDF |
| `npm test` | render check (about 2 minutes, needs poppler: `pdfinfo`, `pdffonts`) |

After editing slides or the theme, update `slides.pdf` with the export command: the root README links to it.
For a new presentation, add a row to the table there.

## Structure

- `theme/` — this theme:
  - `layouts/`, `components/`, `styles/`, `setup/` — layouts, components, styles, Mermaid and code highlighting setup
  - `public/` — placeholder pictures, available to presentations at `/theme/<file>`
  - [`example.md`](example.md) — demo of all layouts
- `presentations/<NN>.<name>-<DD-MM-YYYY>/` — presentations: `slides.md`, `slides.pdf`, `public/`; the name is in English, not transliterated:
  `devops-without-myths`
- `tests/` — render check for the theme and all presentations

## Markup

- Layouts: `cover`, `default`, `section`, `statement`, `image-left`, `image-right`, `diagram`, `end`
- `*text*` — blue accent; `**text**` — bold; `>` — light blue callout with centered text
- `class: arrows` — list with `>` markers
- Diagrams — a ` ```mermaid ` block on the `diagram` layout: it shrinks to fit the slide; block colors are `:::accent`, `:::dark`, `:::muted`
- `class: steps` — a numbered list `1. ### Title` becomes step cards, and the `-` list under it becomes callouts; `**text**` in a callout is blue
- `<Brace label="Label">…</Brace>` — a brace with a label to the right of a list; blank lines are required inside the tag, numbering can continue from any number
- `class: plain-bold` — `**text**` stays gray, without blue
- `class: matrix` — a larger, centered table; a dot is `*●*`
- `class: image-center` — the picture on `image-left` and `image-right` is centered vertically on the slide; only with a short heading, the picture will cover a long one
- `class: small-code` — smaller code, for long examples
- `<BarChart unit=" s" :series="['A', 'B']" :groups="{ first: [1, '<1'], second: [null, 5] }" />` — a bar chart on the `diagram` layout; a string instead of a number is a label without a bar, `null` is a gap
- Text after a picture or chart on the `diagram` layout — a small caption
- A one-off component for a presentation — `components/<Name>.vue` next to `slides.md`
- `photo:` — photo on `cover` and `end`; `image:` — picture on `image-left` and `image-right`
- `themeConfig.pageNumbers` — page numbers; `themeConfig.burst` — color of the rays
