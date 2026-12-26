---
theme: ../../theme
title: Взрывная С4 диаграмма
---

# Взрывная С4 диаграмма

## Алексей Шишин

**DevOps Engineer** в МТС Веб Сервисы, \
**Release Engineer** в Студенческой ИТ-Лаборатории

---
layout: section
---

# Разберём!

---

# Структура доклада

- Что такое С4 диаграмма?
- Для чего нужна С4?
- Уровни С4 диаграммы
- Инструменты
- С4 за 3 шага
- Ликбез
- Задание

---
layout: section
---

# Что такое С4<br>диаграмма?

---
layout: image-right
image: /level-3-components.jpg
class: image-center
---

# С4 диаграмма -

Это способ визуализации архитектуры ПО, который отражает **4&nbsp;уровня абстракции**.

---
layout: image-right
image: /kitten.png
class: image-center
---

# А зачем?

**Быстро** и **понятно** объясняет архитектуру ПО всем участникам команды, а также бизнесу.

В рамках **Лаборатории** она вам поможет сформировать **понимание** проекта

---
layout: section
---

# Уровни *С4*

---

# Уровень *1* - Context

**Верхнеуровневая схема** всей системы. \
На нем изображены:

- Вся система как единый объект
- Роли пользователей
- Внешние интеграции

> **Цель:** Показать границы системы и ее окружение \
> **Вопрос:** Кто пользуется системой и с чем она взаимодействует?

---
layout: diagram
---

# Уровень *1* - Context

![Диаграмма уровня Context для Internet Banking System](/level-1-context.jpg)

Источник: Simon Brown, [c4model.com](https://c4model.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), с изменениями

---

# Уровень *2* - Containers

**Декомпозирует** систему на исполняемые модули - **контейнеры**. \
На нем изображены:

- Приложения, БД, брокеры, API
- Отдельные единицы развертки

> **Цель:** Показать стек и *протоколы* взаимодействия \
> **Вопрос:** Из каких частей состоит система и как они общаются?

---
layout: diagram
---

# Уровень *2* - Containers

![Диаграмма уровня Containers для Internet Banking System](/level-2-containers.jpg)

Источник: Simon Brown, [c4model.com](https://c4model.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), с изменениями

---

# Уровень *3* - Components

**Декомпозирует** один конкретный контейнер. \
На нем изображены:

- Контроллеры, репозитории, сервисы
- Модули бизнес логики

> **Цель:** Показать внутреннюю структуру и зоны ответственности \
> **Вопрос:** Как устроен конкретный сервис внутри?

---
layout: diagram
---

# Уровень *3* - Components

![Диаграмма уровня Components для Internet Banking System](/level-3-components.jpg)

Источник: Simon Brown, [c4model.com](https://c4model.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), с изменениями

---

# Уровень *4* - Code

**Максимальная** техническая реализация. \
На нем изображены:

- Схемы классов, интерфейсы
- Конкретные функции приложения

> **Цель:** Показать реализацию компонента в кодовой базе \
> **Вопрос:** Как это реализовано в коде?

---
layout: section
---

# Инструменты

---
layout: image-right
image: /proxy-cat.jpg
class: image-center
---

# Внеплановый<br>Переезд в Нидерланды

- Miro
- Draw\.IO
- Mermaid
- Structurizr

---
layout: section
---

# Делаем первую<br>диаграмму

---
layout: section
---

# *Шаг 0* Войдите в роль

---
layout: image-left
image: /architect.jpg
---

# *Шаг 0* Войдите в роль

Вы - **Senior Solution Architect**

**Задача:** реализовать схему архитектуры проекта чтобы объяснить ее новым участникам команды.

---
layout: section
---

# *Шаг 1* Объясните менеджеру

<style>
.slidev-layout.section > h1 {
  max-width: none;
}
</style>

---
layout: image-right
image: /manager-cat.png
---

# *Шаг 1* Объясните менеджеру

У менеджера нет технической базы&nbsp;— **нужен самый высокий уровень** абстракции.

> Пользователь хочет *сократить ссылку* и обращается к системе *URL Shortener*

---
layout: diagram
---

# *Шаг 1* Объясните менеджеру

![Диаграмма уровня Context для URL Shortener](/step-1-context.jpg)

---
layout: section
---

# *Шаг 2* Объясните джуну

---
layout: image-left
image: /junior-cat.jpg
---

# *Шаг 2* Объясните джуну

Джун понимает **куда что ходит**, но не уровень репозиториев и контроллеров.

> Web отправляет *REST запрос* для создания короткой ссылки, *API application* делает маппинг short_url → original_url в *PostgreSQL*, а *ClickHouse* собирает метрики

<style>
p, blockquote {
  font-size: 22px;
  line-height: 32px;
}
</style>

---
layout: diagram
---

# *Шаг 2* Объясните джуну

![Диаграмма уровня Containers для URL Shortener](/step-2-containers.jpg)

---
layout: section
---

# *Шаг 3* Объясните сеньору

---
layout: image-right
image: /senior-cat.jpg
class: image-center
---

# *Шаг 3* Объясните сеньору

Сеньор прекрасно понимает систему на уровне кода — ему не нужен высокий уровень абстракции.

> *URL Controller* запрашивает у сервиса *short_url*, а репозиторий сохраняет маппинг в *PostgreSQL*. \
> *URL Controller* берет *original_url* из репозитория для редиректа и передает статистику в *ClickHouse* через *Analytics&nbsp;Service*.

<style>
p, blockquote {
  font-size: 21px;
  line-height: 30px;
}
</style>

---
layout: diagram
---

# *Шаг 3* Объясните сеньору

![Диаграмма уровня Components для URL Shortener](/step-3-components.jpg)

---
layout: section
---

# Ликбез

---

# *С4* итог

C4 - **4 уровня абстракции**, каждый отвечает на свой вопрос.

- **Context** — Кто пользуется и с чем взаимодействует?
- **Containers** — Из чего состоит и как части общаются?
- **Components** — Как устроен сервис внутри?
- **Code** — Как реализовано в коде?

---
layout: statement
---

# *С4* итог

> Каждый следующий уровень — *декомпозиция предыдущего.* \
> Ты *приближаешь камеру*.

---
layout: section
---

# Задание

---
layout: image-right
image: /cheetah.jpg
class: image-center
---

# Задание

Реализуйте С4 диаграмму вашего проекта на **1 и 2 уровне** — **Context & Containers**

---
layout: end
---

# Как меня найти?

**tg**: @worldstxrmoney \
**vk**: vk.com/worldstxrmoney

## Алексей Шишин

**DevOps Engineer** в МТС Веб Сервисы, \
**Release Engineer** в Студенческой ИТ-Лаборатории
