export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
  futureRoute: string;
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Услуги',
    href: '#craft',
    sectionId: 'craft',
    futureRoute: '/services',
  },
  {
    label: 'Наши работы',
    href: '#collection',
    sectionId: 'collection',
    futureRoute: '/projects',
  },
  {
    label: 'О студии',
    href: '#philosophy',
    sectionId: 'philosophy',
    futureRoute: '/studio',
  },
  {
    label: 'Контакты',
    href: '#atelier',
    sectionId: 'atelier',
    futureRoute: '/contacts',
  },
];

export const FUTURE_ROUTES = [
  '/',
  '/services',
  '/services/:slug',
  '/projects',
  '/projects/:slug',
  '/studio',
  '/calculator',
  '/contacts',
  '/admin',
] as const;
