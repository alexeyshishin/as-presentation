# as-presentation

🇬🇧 [English version](README.md)

Мои презентации на [Slidev](https://sli.dev) о DevOps, архитектуре ПО и безопасности CI/CD и общая тема для них.

## Презентации

В скобках указан язык слайдов.

| Презентация | Дата | Слайды |
|-------------|------|--------|
| Взрывная С4 диаграмма (RU) | 21.06.2026 | [PDF](presentations/01.explosive-c4-diagram-21-06-2026/slides.pdf) |
| DevOps без мифов (RU) | 04.08.2026 | [PDF](presentations/02.devops-without-myths-04-08-2026/slides.pdf) |
| Security Pipeline (EN) | 25.12.2026 | [PDF](presentations/03.security-pipeline-25-12-2026/slides.pdf) |

## Локальный запуск

Нужен Node.js 22.22 или новее. Зависимости ставятся один раз, после этого любую презентацию можно открыть в браузере:

```bash
git clone https://github.com/alexeyshishin/as-presentation.git
cd as-presentation
npm install
npm run dev:deck -- presentations/03.security-pipeline-25-12-2026/slides.md --open
```

`npm run dev` открывает демо темы со всеми макетами.

## Тема

Как сделать свою презентацию, экспортировать её в PDF и размечать слайды — в [theme/README_RUS.md](theme/README_RUS.md).

## Лицензия

- Код: [MIT](LICENSE). Сюда входят `theme/`, `tests/` и конфигурация в корне.
- Слайды: [CC-BY-NC-4.0](presentations/LICENSE). Сюда входит всё в `presentations/`, включая компоненты, стили и примеры кода. Их можно распространять и перерабатывать с указанием автора; коммерческое использование запрещено.

У чужих схем своя лицензия: источник и лицензия указаны на слайдах.
