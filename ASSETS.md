# ASSETS — Источники, лицензии и оптимизация

Все визуальные материалы проекта оптимизированы локально скриптом `scripts/optimize-media.mjs` (библиотека `sharp`) в адаптивные наборы **AVIF**, **WebP** и **JPEG** (`public/media/`) с поддержкой `<picture>`, `srcset`, `sizes`, `fetchpriority="high"` для Hero и `loading="lazy"` для сцен ниже первого экрана.

---

## 1. Оригинальные AI-материалы кампании SPECTRE

Созданы специально для концепт-проекта SPECTRE в единой арт-дирекшне (Night Blue Metallic Porsche 911, монументальный бетон, мокрый асфальт, тёплый 2800K архитектурный свет).

| ID ассета | Сцена | Пропорция | Размеры (`public/media/`) | Описание | Статус / Лицензия |
|---|---|---|---|---|---|
| `hero-desktop` | 01 · The Arrival (Desktop) | 16:9 | `640w`, `1280w`, `1920w` | Porsche 911 Night Blue Metallic под бетонным навесом в сумерках, мокрый асфальт | Оригинальная AI-генерация (концепт) |
| `hero-mobile` | 01 · The Arrival (Mobile) | 9:16 | `480w`, `960w` | Отдельная вертикальная композиция с бетонным фасадом сверху и Porsche 911 внизу | Оригинальная AI-генерация (концепт) |
| `hero-closeup` | 01 · Hero Scroll Reveal | 16:9 | `640w`, `1280w`, `1920w` | Крупный архитектурный план капота, крыла и LED-фары Porsche 911 | Оригинальная AI-генерация (кадрирование) |
| `philosophy-main` | 02 · The Philosophy | 3:4 | `640w`, `1280w` | Заднее крыло Porsche 911, тонкая красная линия LED-фонаря, бетонное отражение | Оригинальная AI-генерация (концепт) |
| `philosophy-detail` | 02 · The Philosophy (Макро) | 4:5 | `640w`, `1280w` | Гидрофобные капли и тёплое отражение на тёмно-синем металлическом лаке | Оригинальная AI-генерация (концепт) |
| `craft-01-ppf` | 03 · The Craft (PPF) | 3:4 | `640w`, `1280w` | Позиционирование прозрачной полиуретановой плёнки PPF вдоль грани крыла Porsche 911 | Оригинальная AI-генерация (концепт) |
| `craft-02-ceramic` | 03 · The Craft (Керамика) | 3:4 | `640w`, `1280w` | Глубокий мокрый глянец борта Porsche 911 под линейным светом студии | Оригинальная AI-генерация (концепт) |
| `craft-03-polish` | 03 · The Craft (Полировка) | 3:4 | `640w`, `1280w` | Зеркальное отражение архитектуры и тёплого света в отполированном лаке | Оригинальная AI-генерация (концепт) |
| `transform-after` | 04 · The Transformation (ПОСЛЕ) | 16:9 | `640w`, `1280w`, `1920w` | Чистое отражение линейного света на тёмно-синем лаке (исходник на базе `craft-02-ceramic`) | Оригинальная AI-визуализация (концепт) |
| `transform-before` | 04 · The Transformation (ДО) | 16:9 | `640w`, `1280w`, `1920w` | Пиксельно-совмещённая пара к `transform-after` с оптической симуляцией микрорисок/паутинки и рассеяния блика без искусственного затемнения | Оптическая симуляция на базе AI-исходника (явно маркировано в UI) |
| `collection-porsche-911` | 05 · The Collection (01) | 3:2 | `640w`, `1280w` | Porsche 911 Night Blue Metallic на мокром асфальте у тёмного бетонного монолита | Оригинальная AI-генерация (концепт) |
| `atelier-studio` | 06 · The Atelier | 16:9 | `640w`, `1280w`, `1920w` | Светлая современная детейлинг-студия из бетона, стекла и стали с Porsche 911 | Оригинальная AI-генерация (концепт) |

---

## 2. Лицензированные фотографии (Pexels License — бесплатное коммерческое использование)

Для ряда позиций использованы проверенные фотографии с Pexels с единой авторской цветокоррекцией под палитру *Cinematic Monolith* (`Obsidian / Midnight / Titanium`).

| ID ассета | Сцена | Источник и ID | URL источника | Лицензия |
|---|---|---|---|---|
| `craft-04-interior` | 03 · The Craft (Салон) | Pexels Photo `#10054673` | https://www.pexels.com/photo/car-vehicle-luxury-black-10054673/ | [Pexels License](https://www.pexels.com/license/) (Free for commercial & personal use, no attribution required) |
| `collection-bmw-m4` | 05 · The Collection (BMW M4) | Pexels Photo `#3581833` | https://www.pexels.com/photo/black-bmw-m4-3581833/ | [Pexels License](https://www.pexels.com/license/) |
| `collection-amg-gt` | 05 · The Collection (Mercedes-AMG GT) | Pexels Photo `#26563774` | https://www.pexels.com/photo/black-mercedes-amg-gt-on-road-26563774/ | [Pexels License](https://www.pexels.com/license/) |
| `collection-audi-rs6` | 05 · The Collection (Audi RS6) | Pexels Photo `#8586696` | https://www.pexels.com/photo/close-up-of-a-black-shiny-car-8586696/ | [Pexels License](https://www.pexels.com/license/) |

---

## 3. Шрифты и графика

- **Cormorant Garamond** — SIL Open Font License 1.1 (Google Fonts, кириллица).
- **Manrope** — SIL Open Font License 1.1 (Google Fonts, кириллица).
- **Логотип `SPECTRE` и монограмма `S`** — оригинальный inline SVG и `public/favicon.svg`, созданы в рамках данного проекта.
