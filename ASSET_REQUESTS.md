# ASSET_REQUESTS — ТЗ на финальный коммерческий медиапакет (Phase 02 / Real Studio Production)

На этапе **Phase 01** сайт полностью укомплектован согласованными фотореалистичными материалами (оригинальные AI-рендеры + цветокорректированные лицензированные фото Pexels).

Если проект будет развиваться до реального коммерческого запуска действующей студии или вы захотите заменить демонстрационные/стоковые кадры на 100% уникальную единую съёмку, ниже приведён точный перечень рекомендуемых ассетов, пропорций, разрешений и промптов.

---

## 1. Hero Camera-Dolly Sequence (для реального изменения перспективы в Сцене 01)

Сейчас в `HeroArrival` используется честный переход от общего плана (`hero-desktop`) к крупному плану (`hero-closeup`) без искажающих 3D-деформаций статичного фото. Для кинематографического реального наезда камеры с изменением параллакса кузова рекомендуется:

- **Формат:** WebM (VP9 / AV1) + MP4 (H.265/H.264) либо оптимизированная последовательность из 90–120 WebP-кадров.
- **Разрешение:** Desktop `1920 × 1080` (16:9), Mobile `1080 × 1920` (9:16), 24/30 fps, длительность 4–5 сек (плавный dolly-in от общего плана Porsche 911 под бетонным навесом к крупному плану LED-фары и переднего крыла).
- **Освещение:** сумерки (blue hour), мокрый асфальт, одна линейная тёплая 2800K лампа в бетонном потолке.

---

## 2. Реальная парная макросъёмка Before / After (Сцена 04 — The Transformation)

Текущая пара `transform-before` / `transform-after` честно маркирована как AI-визуализация + оптическая симуляция. Для коммерческой студии рекомендуется реальная съёмка со штатива:

- **Пропорция / разрешение:** `16:9`, минимум `2400 × 1350 px`.
- **Условия съёмки:** жёстко зафиксированный штатив, ручной фокус, ручная экспозиция (ISO/выдержка/диафрагма и баланс белого заблокированы), одинаковое положение линейных инспекционных ламп.
- **Кадр ДО:** тёмно-синее или чёрное лакокрасочное покрытие с реальной мойчной паутинкой (swirl marks) вокруг отражения инспекционной лампы.
- **Кадр ПОСЛЕ:** тот же участок после многоступенчатой полировки — идентичная яркость, экспозиция и геометрия блика, но абсолютная оптическая чёткость без рисок.

---

## 3. Единая архитектурная серия для The Collection (BMW M4, Mercedes-AMG GT, Audi RS6)

Сейчас `collection-bmw-m4`, `collection-amg-gt` и `collection-audi-rs6` используют лицензированные фотографии Pexels с унифицированной цветокоррекцией. Чтобы все 4 автомобиля коллекции были сняты в **одной и той же бетонной локации** (идентичной `hero-desktop` и `collection-porsche-911`), ниже готовые промпты для генерации (или бриф для фотографа):

### 3.1. `collection-bmw-m4` (`3:2`, `2400 × 1600 px`)
> Prompt: `Ultra-photorealistic luxury automotive commercial photograph, 3:2 landscape. Deep Metallic Dark Slate-Blue BMW M4 Competition coupe parked at a low sculptural three-quarter front angle on wet dark asphalt inside a brutalist raw poured concrete architectural courtyard at blue-hour twilight. Warm 2800K recessed architectural ceiling strip reflecting along the hood and roofline, crisp glowing LED headlights, realistic mirror reflections on wet concrete. Medium format 50mm lens, obsidian shadows (#080B10), midnight blue ambient sky (#152534), zero text, zero license plate text, zero people.`

### 3.2. `collection-amg-gt` (`3:2`, `2400 × 1600 px`)
> Prompt: `Ultra-photorealistic luxury automotive commercial photograph, 3:2 landscape. Obsidian Graphite Metallic Mercedes-AMG GT Coupe parked at a dramatic low three-quarter angle on wet dark basalt stone in front of a monumental raw concrete and dark smoked-glass architectural pavilion at blue-hour twilight. Long sculpted hood reflecting a crisp warm 2800K linear architectural light bar, softly glowing headlights, realistic ground reflections. Medium format 50mm lens, deep obsidian shadows, zero text, zero license plate text, zero people.`

### 3.3. `collection-audi-rs6` (`3:2`, `2400 × 1600 px`)
> Prompt: `Ultra-photorealistic luxury automotive commercial photograph, 3:2 landscape. Deep Midnight Blue Metallic Audi RS6 Avant parked in a poised low three-quarter front stance beneath a brutalist cantilevered concrete overhang at blue-hour twilight. Wet dark asphalt reflections, sharp glowing matrix LED headlights, subtle warm 2800K architectural glow behind tall dark glass windows. Medium format 50mm lens, obsidian and midnight blue campaign grade, zero text, zero license plate text, zero people.`

### 3.4. `craft-04-interior` (`3:4`, `1800 × 2400 px`) — опциональная замена на интерьер Porsche 911 (992)
> Prompt: `Ultra-photorealistic 3:4 vertical luxury automotive editorial photograph of a Porsche 911 (992) interior cockpit detail: matte charcoal stitched leather dashboard and sport seat bolster, dark anthracite Alcantara steering wheel rim, brushed dark titanium metallic trim and tactile switches. Soft directional architectural daylight revealing fine natural leather grain and precision stitching, deep moody obsidian shadows, shot on 50mm medium format lens, strictly no text, no watermarks, no people.`
