export interface ProjectCase {
  id: string;
  slug: string;
  index: string;
  model: string;
  edition: string;
  category: string;
  serviceId: string;
  summary: string;
  scope: string[];
  finishNote: string;
  imageId: string;
  imageAlt: string;
}

export const PROJECTS: ProjectCase[] = [
  {
    id: 'porsche-911',
    slug: 'porsche-911-carrera',
    index: '01',
    model: 'Porsche 911',
    edition: 'Night Blue Metallic · Концепт-кейс',
    category: 'Полная защита PPF + Керамика',
    serviceId: 'ppf',
    summary:
      'Полная оклейка кузова оптически прозрачной полиуретановой плёнкой с подворотом кромок и финишным гидрофобным слоем.',
    scope: [
      'Подготовительная коррекция ЛКП',
      'Полная защита кузова и оптики PPF',
      'Керамический состав поверх плёнки и дисков',
      'Консервация кожаного интерьера',
    ],
    finishNote: 'Глянцевый полиуретан · 5 дней в студии',
    imageId: 'collection-porsche-911',
    imageAlt: 'Porsche 911 цвета Night Blue Metallic в архитектурном бетонном павильоне в сумерках',
  },
  {
    id: 'bmw-m4',
    slug: 'bmw-m4-competition',
    index: '02',
    model: 'BMW M4',
    edition: 'Deep Slate Metallic · Концепт-кейс',
    category: 'Полировка кузова + Кварц',
    serviceId: 'polishing',
    summary:
      'Многоступенчатая восстановительная коррекция лакокрасочного покрытия, защита карбоновой крыши и многослойная керамика.',
    scope: [
      'Двухступенчатая восстановительная полировка',
      'Защита передней части и карбоновой крыши PPF',
      'Двухслойное кварцевое покрытие кузова',
      'Гидрофобная обработка остекления',
    ],
    finishNote: 'Зеркальная глубина · 4 дня в студии',
    imageId: 'collection-bmw-m4',
    imageAlt: 'BMW M4 в тёмном металлическом цвете на мокром бетонном покрытии в сумерках',
  },
  {
    id: 'mercedes-amg-gt',
    slug: 'mercedes-amg-gt',
    index: '03',
    model: 'Mercedes-AMG GT',
    edition: 'Obsidian Graphite · Концепт-кейс',
    category: 'Керамические покрытия',
    serviceId: 'ceramic',
    summary:
      'Выведение абсолютного оптического зеркала на длинном капоте и кристаллизация защитного кварцевого комплекса.',
    scope: [
      'Антиголограммная финишная полировка',
      'Трёхслойный керамический комплекс',
      'Термостойкая защита дисков и суппортов',
      'Детейлинг салона из кожи Nappa и алькантары',
    ],
    finishNote: 'Глубокий мокрый глянец · 3 дня в студии',
    imageId: 'collection-amg-gt',
    imageAlt: 'Mercedes-AMG GT в графитовом цвете на фоне монументального бетона и тёмного стекла',
  },
  {
    id: 'audi-rs6',
    slug: 'audi-rs6-avant',
    index: '04',
    model: 'Audi RS6',
    edition: 'Midnight Blue · Концепт-кейс',
    category: 'Комплексный детейлинг',
    serviceId: 'interior',
    summary:
      'Всесезонный защитный комплекс: полиуретановая броня фронтальной группы, керамика кузова и глубокая консервация салона.',
    scope: [
      'Защита зон риска полиуретаном PPF',
      'Керамическая защита лакокрасочного слоя',
      'Реставрация матовости кожи и алькантары',
      'Защита глянцевых вставок интерьера плёнкой',
    ],
    finishNote: 'Архитектурный комплекс · 4 дня в студии',
    imageId: 'collection-audi-rs6',
    imageAlt: 'Audi RS6 тёмно-синего цвета под современным бетонным навесом в вечерних сумерках',
  },
];
