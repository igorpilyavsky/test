export type PortfolioCategory = 'all' | 'portrait' | 'lifestyle' | 'wedding';

export interface PortfolioItem {
  id: string;
  title: string;
  location: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
}

export interface ServicePackage {
  id: string;
  badge: string;
  title: string;
  price: string;
  duration: string;
  featured?: boolean;
  features: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  shootType: string;
}

export const NAV_LINKS = [
  { href: '#portfolio', label: 'Портфоліо' },
  { href: '#about', label: 'Про мене' },
  { href: '#services', label: 'Послуги' },
  { href: '#testimonials', label: 'Відгуки' },
  { href: '#contact', label: 'Контакти' },
] as const;

export const PORTFOLIO_FILTERS: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'Усі' },
  { id: 'portrait', label: 'Портрет' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'wedding', label: 'Love Story & Весілля' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'portrait-1',
    title: 'Ранкове світло',
    location: 'Умань · Студія',
    category: 'portrait',
    categoryLabel: 'Портрет',
    image: './images/portfolio-portrait-1.jpg',
    alt: 'Портрет дівчини в бежевому светрі біля світлого вікна з лляними шторами',
  },
  {
    id: 'wedding-1',
    title: 'Прогулянка в Софіївці',
    location: 'Умань · Дендропарк',
    category: 'wedding',
    categoryLabel: 'Love Story & Весілля',
    image: './images/portfolio-wedding-1.jpg',
    alt: 'Весільний портрет пари біля камʼяної балюстради та верби у золотому світлі',
  },
  {
    id: 'lifestyle-1',
    title: 'Тепла неділя вдома',
    location: 'Умань · Домашня зйомка',
    category: 'lifestyle',
    categoryLabel: 'Lifestyle',
    image: './images/portfolio-lifestyle-1.jpg',
    alt: 'Затишний ранковий кадр із книгою та керамічною чашкою кави біля вікна',
  },
  {
    id: 'portrait-2',
    title: 'Сонце у травах',
    location: 'Черкащина · Золота година',
    category: 'portrait',
    categoryLabel: 'Портрет',
    image: './images/portfolio-portrait-2.jpg',
    alt: 'Ніжний портрет дівчини у лляній сукні на лузі в променях західного сонця',
  },
  {
    id: 'lifestyle-2',
    title: 'Кава та осінній парк',
    location: 'Умань · Прогулянка',
    category: 'lifestyle',
    categoryLabel: 'Lifestyle',
    image: './images/portfolio-lifestyle-2.jpg',
    alt: 'Жінка в бежевому тренчі з букетом ромашок та кавою під час прогулянки в парку',
  },
  {
    id: 'wedding-2',
    title: 'Захід сонця для двох',
    location: 'Околиці Умані · Love Story',
    category: 'wedding',
    categoryLabel: 'Love Story & Весілля',
    image: './images/portfolio-wedding-2.jpg',
    alt: 'Закохана пара в обіймах серед золотого поля на заході сонця',
  },
  {
    id: 'portrait-3',
    title: 'Тихий мінімалізм',
    location: 'Умань · Портретна серія',
    category: 'portrait',
    categoryLabel: 'Портрет',
    image: './images/portfolio-portrait-3.jpg',
    alt: 'Мінімалістичний студійний портрет дівчини у пісочному лляному жакеті',
  },
  {
    id: 'lifestyle-3',
    title: 'Найцінніші обійми',
    location: 'Умань · Сімейний lifestyle',
    category: 'lifestyle',
    categoryLabel: 'Lifestyle',
    image: './images/portfolio-lifestyle-3.jpg',
    alt: 'Теплий сімейний момент мами з дитиною на світлому дивані біля вікна',
  },
  {
    id: 'wedding-3',
    title: 'Ранок нареченої',
    location: 'Умань · Весільна історія',
    category: 'wedding',
    categoryLabel: 'Love Story & Весілля',
    image: './images/portfolio-wedding-3.jpg',
    alt: 'Елегантний портрет нареченої в мінімалістичній сукні біля високих світлих вікон',
  },
];

export const ABOUT_FACTS = [
  { value: '6+ років', label: 'у портретній та весільній фотографії' },
  { value: 'Умань та Україна', label: 'студійні, паркові та виїзні зйомки' },
  { value: '7–14 днів', label: 'дбайлива віддача готової серії' },
] as const;

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'portrait-lifestyle',
    badge: 'Індивідуальна зйомка',
    title: 'Портрет / Lifestyle',
    price: '3 200 ₴',
    duration: '1–1.5 години · Умань',
    features: [
      'Допомога з образом, настроєм та підбором локації',
      'Від 60 фотографій в авторській кольорокорекції',
      'Готова онлайн-галерея протягом 7 днів',
      'Зручне завантаження фото у високій якості',
    ],
  },
  {
    id: 'love-story',
    badge: 'Популярний вибір',
    title: 'Love Story',
    price: '4 500 ₴',
    duration: '1.5–2 години · парна зйомка',
    featured: true,
    features: [
      'Консультація щодо образів і маршруту прогулянки',
      'Від 90 фотографій в авторській обробці',
      'Перші 10 кадрів уже через 48 годин',
      'Закрита онлайн-галерея для вас і близьких',
    ],
  },
  {
    id: 'wedding-day',
    badge: 'Весільна історія',
    title: 'Весільний день',
    price: 'від 14 000 ₴',
    duration: 'від 6 годин · Умань та виїзд',
    features: [
      'Репортажна зйомка дня та камерна прогулянка',
      'Попередня зустріч і допомога з таймінгом',
      'Від 350 фото + превʼю серії наступного дня',
      'Зберігання онлайн-галереї протягом 1 року',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '«З Настею було настільки легко й спокійно, що ми взагалі забули про камеру. Отримали живі, теплі кадри, які хочеться переглядати знову і знову.»',
    author: 'Дарина та Максим',
    shootType: 'Love Story · Софіївка, Умань',
  },
  {
    id: 't2',
    quote:
      '«Вперше на фотосесії мені не доводилося напружено позувати. Анастасія дуже тонко відчуває світло і настрій — кожен портрет виглядає як кадр із фільму.»',
    author: 'Олександра К.',
    shootType: 'Індивідуальний портрет · Умань',
  },
  {
    id: 't3',
    quote:
      '«Наше весілля було камерним і щирим, і Настя зберегла саме цю атмосферу. Вже наступного ранку ми отримали перші кадри й не могли стримати усмішки.»',
    author: 'Анна та Владислав',
    shootType: 'Весільна зйомка · Черкащина',
  },
];

export const CONTACT_LINKS = {
  city: 'Умань, Черкаська область · виїзні зйомки по Україні',
  telegramHandle: '@anastasiia_pyliavska',
  telegramUrl: 'https://t.me/anastasiia_pyliavska',
  instagramHandle: '@pyliavska.photo',
  instagramUrl: 'https://instagram.com/pyliavska.photo',
  email: 'hello@pyliavska.photo',
};
