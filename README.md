# as-presentation

🇷🇺 [Русская версия](README_RUS.md)

My [Slidev](https://sli.dev) presentations on DevOps, software architecture and CI/CD security, and the theme they share.

## Presentations

Titles are translated; the slides themselves are in the language shown in brackets.

| Presentation | Date | Slides |
|--------------|------|--------|
| Explosive C4 Diagram (RU) | 2026-06-21 | [PDF](presentations/01.explosive-c4-diagram-21-06-2026/slides.pdf) |
| DevOps Without Myths (RU) | 2026-08-04 | [PDF](presentations/02.devops-without-myths-04-08-2026/slides.pdf) |
| Security Pipeline (EN) | 2026-12-25 | [PDF](presentations/03.security-pipeline-25-12-2026/slides.pdf) |

## Run locally

Requires Node.js 22.22 or later. Install the dependencies once, then open any presentation in the browser:

```bash
git clone https://github.com/alexeyshishin/as-presentation.git
cd as-presentation
npm install
npm run dev:deck -- presentations/03.security-pipeline-25-12-2026/slides.md --open
```

`npm run dev` opens the theme demo with every layout.

## Theme

How to make your own presentation, export it to PDF and mark up slides: [theme/README.md](theme/README.md).

## License

- Code: [MIT](LICENSE). This covers `theme/`, `tests/` and the root configuration.
- Slides: [CC-BY-NC-4.0](presentations/LICENSE). This covers everything in `presentations/`, including components, styles and code samples. You may share and adapt them with attribution; commercial use is not allowed.

Third-party diagrams keep their own license; the source and license are given on the slides.
