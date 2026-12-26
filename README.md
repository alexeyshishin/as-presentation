# as-presentation

Презентации на Slidev с общей темой.

## Quick start

Пример презентации, файл `presentations/01.my-talk-26-12-2026/slides.md`:

````md
---
theme: ../../theme
title: Моя презентация
photo: /theme/photo.svg
themeConfig:
  pageNumbers: true
---

# Моя презентация

## Имя Фамилия

**Должность** в Компании

---
layout: section
---

# *Шаг 1* Первая тема

---

# Обычный *слайд*

Текст с **важными словами**:

- первый пункт
- второй пункт

> Главная мысль слайда

---
layout: image-right
image: /theme/picture.svg
---

# Текст и *картинка*

Короткое объяснение рядом с картинкой.

---
layout: diagram
---

# *Схема*

```mermaid
flowchart LR
  a[Начало]:::dark --> b[Середина]:::accent --> c[Конец]
```

---
layout: end
photo: /theme/photo.svg
---

# Как меня найти?

**tg**: @username

## Имя Фамилия
````

Запуск, нужен Node >= 22.22:

```sh
npm install
mkdir -p presentations/01.my-talk-26-12-2026
npm run dev:deck -- presentations/01.my-talk-26-12-2026/slides.md --open
```

Перед последней командой сохраните пример выше в `slides.md` этой папки. Заглушки `/theme/photo.svg` и `/theme/picture.svg`
лежат в теме, свои картинки кладите в `public/` рядом со `slides.md`.
Для PDF и тестов один раз поставьте браузер: `npx playwright install chromium`.

## Команды

| Команда | Что делает |
|---------|------------|
| `npm run dev` | демо темы |
| `npm run dev:deck -- presentations/<папка>/slides.md` | презентация |
| `npm run export -- presentations/<папка>/slides.md --output <файл>.pdf` | экспорт в PDF |
| `npm test` | проверка рендера (около 2 минут, нужен poppler: `pdfinfo`, `pdffonts`) |

## Структура

- `theme/` — общая тема Slidev (`slidev-theme-as`): макеты, компоненты, стили; `example.md` показывает все макеты
- `presentations/<NN>.<имя>-<ДД-ММ-ГГГГ>/` — презентации
- `tests/` — проверка рендера темы и всех презентаций

## Разметка

- Макеты: `cover`, `default`, `section`, `statement`, `image-left`, `image-right`, `diagram`, `end`
- `*текст*` — синий акцент; `**текст**` — жирный; `>` — голубая плашка, текст по центру
- `class: arrows` — список с маркерами `>`
- Схемы — блок ` ```mermaid ` на макете `diagram`: сама ужимается под слайд; цвета блоков — `:::accent`, `:::dark`, `:::muted`
- `class: steps` — нумерованный список `1. ### Название` становится карточками шагов, список `-` под ним — плашками; `**текст**` в плашке — синяя
- `<Brace label="Подпись">…</Brace>` — скобка с подписью справа от списка; внутри тега нужны пустые строки, нумерация продолжается с любого числа
- `class: plain-bold` — `**текст**` остаётся серым, без синего
- `class: matrix` — таблица крупнее, по центру; точка — `*●*`
- `class: image-center` — картинка на `image-left` и `image-right` по центру слайда по вертикали; только с коротким заголовком, длинный она перекроет
- `class: small-code` — код мельче, для длинных примеров
- `<BarChart unit=" s" :series="['A', 'B']" :groups="{ first: [1, '<1'], second: [null, 5] }" />` — столбчатый график на макете `diagram`; строка вместо числа — подпись без столбца, `null` — пропуск
- Текст после картинки или графика на макете `diagram` — мелкая подпись
- Разовый компонент презентации — `components/<Имя>.vue` рядом со `slides.md`
- `photo:` — фото на `cover` и `end`; `image:` — картинка на `image-left` и `image-right`
- `themeConfig.pageNumbers` — номера страниц; `themeConfig.burst` — цвет лучей
