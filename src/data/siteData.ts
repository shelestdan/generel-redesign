import customer103 from '../assets/customer-103.jpg';
import customer104 from '../assets/customer-104.jpg';
import heroGeneral from '../assets/hero-general.jpg';
import processImage from '../assets/process.jpg';
import productFront from '../assets/product-front.jpg';
import productSide from '../assets/product-side.jpg';

export const media = {
  heroGeneral,
  productFront,
  productSide,
  customer103,
  customer104,
  processImage,
};

export const navItems = [
  { label: 'Прайс лист', href: '/#прайс-лист' },
  { label: 'Каталог', href: '/#каталог' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Отзывы', href: '/#отзывы' },
  { label: 'Видео отзывы', href: '/video-reviews' },
  { label: 'Контакты', href: '/#контакты' },
];

export const heroStats = [
  { label: 'Материал', value: 'Жаропрочный композит' },
  { label: 'Цена от', value: '2 400 ₽' },
  { label: 'Установка', value: '30 секунд' },
  { label: 'Гарантия', value: '3 года' },
  { label: 'Марок авто', value: '2000+' },
];

export const proofPoints = [
  'Не сетки, не шторки и не мутная силиконовая пленка',
  'Изготавливается под конкретную марку, модель и год автомобиля',
  'Светопропускание: 3, 5, 10, 15, 20, 35 и 50%',
  'Три варианта установки: лента, магниты или водный раствор',
];

export type PriceRow = {
  id: string;
  name: string;
  priceValue: number;
  price: string;
  oldPrice?: string;
  description: string;
  image?: string;
  category: 'Комплект' | 'Спецкомплект' | 'Дополнительно';
};

export const priceRows: PriceRow[] = [
  {
    id: 'econom',
    name: 'ЭКОНОМ',
    priceValue: 2400,
    price: '2 400 ₽',
    oldPrice: '2 800 ₽',
    description: 'Материал: полиэфир. Базовый комплект на два стекла.',
    image: productSide,
    category: 'Комплект',
  },
  {
    id: 'standard',
    name: 'СТАНДАРТ',
    priceValue: 3200,
    price: '3 200 ₽',
    oldPrice: '3 800 ₽',
    description: 'Жаропрочный композит, 3 слоя, антицарапное покрытие.',
    image: productFront,
    category: 'Комплект',
  },
  {
    id: 'vip',
    name: 'VIP',
    priceValue: 4200,
    price: '4 200 ₽',
    oldPrice: '4 600 ₽',
    description: 'Композит 4 слоя, ударопрочный и износостойкий.',
    image: customer103,
    category: 'Комплект',
  },
  {
    id: 'vip-plus',
    name: 'VIP+',
    priceValue: 4400,
    price: '4 400 ₽',
    oldPrice: '4 800 ₽',
    description: 'Композит 5 слоев, усиленная жесткость и ресурс.',
    image: customer104,
    category: 'Комплект',
  },
  {
    id: 'truck',
    name: 'VIP+ грузовые',
    priceValue: 4600,
    price: '4 600 ₽',
    description: 'Комплект VIP+ для грузовых автомобилей.',
    category: 'Спецкомплект',
  },
  {
    id: 'windshield',
    name: 'VIP+ лобовое',
    priceValue: 4800,
    price: '4 800 ₽',
    description: 'Лобовое стекло до 1500x700 мм.',
    category: 'Спецкомплект',
  },
  {
    id: 'static',
    name: 'СТАТИКА',
    priceValue: 1200,
    price: '1 200 ₽',
    description: 'Мягкая черно-матовая тонировка, установка на раствор.',
    category: 'Комплект',
  },
  {
    id: 'gel',
    name: 'ГЕЛЕВАЯ',
    priceValue: 3900,
    price: '3 900 ₽',
    description: 'Жесткая черно-матовая тонировка, установка на раствор.',
    category: 'Комплект',
  },
  {
    id: 'magnets',
    name: 'Магниты для фиксации',
    priceValue: 1000,
    price: '1 000 ₽',
    description: '8 комплектов магнитов для дополнительной фиксации.',
    category: 'Дополнительно',
  },
  {
    id: 'tape',
    name: 'Двухсторонняя лента',
    priceValue: 150,
    price: '150 ₽',
    description: 'Узкая прозрачная лента, 20 метров.',
    category: 'Дополнительно',
  },
];

export const priceTiers = priceRows.filter((row) => row.image);

export type CatalogCar = {
  id: string;
  brand: string;
  model: string;
  years: string;
  category: 'Легковой' | 'Кроссовер' | 'Внедорожник' | 'Коммерческий';
  aliases?: string[];
};

export const carCatalog: CatalogCar[] = [
  { id: 'toyota-camry', brand: 'Toyota', model: 'Camry', years: '2006-2026', category: 'Легковой', aliases: ['тойота камри', 'camri', 'камри'] },
  { id: 'toyota-corolla', brand: 'Toyota', model: 'Corolla', years: '2007-2026', category: 'Легковой', aliases: ['тойота королла'] },
  { id: 'toyota-rav4', brand: 'Toyota', model: 'RAV4', years: '2006-2026', category: 'Кроссовер', aliases: ['рав4', 'рав 4'] },
  { id: 'toyota-prado', brand: 'Toyota', model: 'Land Cruiser Prado', years: '2002-2026', category: 'Внедорожник', aliases: ['прадо', 'lc prado'] },
  { id: 'toyota-lc300', brand: 'Toyota', model: 'Land Cruiser 300', years: '2021-2026', category: 'Внедорожник', aliases: ['lc300', 'ленд крузер 300'] },
  { id: 'toyota-harrier', brand: 'Toyota', model: 'Harrier', years: '2013-2026', category: 'Кроссовер', aliases: ['харриер'] },
  { id: 'changan-hunter-plus', brand: 'Changan', model: 'Hunter Plus', years: '2023-2026', category: 'Коммерческий', aliases: ['чанган хантер плюс', 'hunter'] },
  { id: 'changan-uni-k', brand: 'Changan', model: 'UNI-K', years: '2021-2026', category: 'Кроссовер', aliases: ['юник', 'uni k'] },
  { id: 'changan-cs35', brand: 'Changan', model: 'CS35 Plus', years: '2018-2026', category: 'Кроссовер', aliases: ['cs35 plus', 'цс35'] },
  { id: 'changan-cs55', brand: 'Changan', model: 'CS55 Plus', years: '2019-2026', category: 'Кроссовер', aliases: ['cs55 plus', 'цс55'] },
  { id: 'haval-jolion', brand: 'Haval', model: 'Jolion', years: '2021-2026', category: 'Кроссовер', aliases: ['хавал джолион'] },
  { id: 'haval-f7', brand: 'Haval', model: 'F7', years: '2019-2026', category: 'Кроссовер', aliases: ['хавал ф7'] },
  { id: 'haval-dargo', brand: 'Haval', model: 'Dargo', years: '2020-2026', category: 'Кроссовер', aliases: ['дарго'] },
  { id: 'geely-monjaro', brand: 'Geely', model: 'Monjaro', years: '2021-2026', category: 'Кроссовер', aliases: ['джили монжаро'] },
  { id: 'geely-coolray', brand: 'Geely', model: 'Coolray', years: '2018-2026', category: 'Кроссовер', aliases: ['кулрей'] },
  { id: 'geely-tugella', brand: 'Geely', model: 'Tugella', years: '2019-2026', category: 'Кроссовер', aliases: ['тугелла'] },
  { id: 'kia-rio', brand: 'Kia', model: 'Rio', years: '2011-2026', category: 'Легковой', aliases: ['киа рио'] },
  { id: 'kia-k5', brand: 'Kia', model: 'K5', years: '2020-2026', category: 'Легковой', aliases: ['киа к5', 'optima'] },
  { id: 'kia-sportage', brand: 'Kia', model: 'Sportage', years: '2010-2026', category: 'Кроссовер', aliases: ['спортейдж'] },
  { id: 'hyundai-solaris', brand: 'Hyundai', model: 'Solaris', years: '2011-2026', category: 'Легковой', aliases: ['хендай солярис'] },
  { id: 'hyundai-creta', brand: 'Hyundai', model: 'Creta', years: '2016-2026', category: 'Кроссовер', aliases: ['крета'] },
  { id: 'hyundai-tucson', brand: 'Hyundai', model: 'Tucson', years: '2015-2026', category: 'Кроссовер', aliases: ['туссан', 'тускан'] },
  { id: 'bmw-x5', brand: 'BMW', model: 'X5', years: '2007-2026', category: 'Внедорожник', aliases: ['бмв х5'] },
  { id: 'bmw-x6', brand: 'BMW', model: 'X6', years: '2008-2026', category: 'Внедорожник', aliases: ['бмв х6'] },
  { id: 'audi-q3', brand: 'Audi', model: 'Q3', years: '2011-2026', category: 'Кроссовер', aliases: ['ауди q3'] },
  { id: 'audi-q5', brand: 'Audi', model: 'Q5', years: '2008-2026', category: 'Кроссовер', aliases: ['ауди q5'] },
  { id: 'audi-q7', brand: 'Audi', model: 'Q7', years: '2006-2026', category: 'Внедорожник', aliases: ['ауди q7'] },
  { id: 'mercedes-e', brand: 'Mercedes-Benz', model: 'E-Class', years: '2002-2026', category: 'Легковой', aliases: ['мерседес e', 'e class', 'ешка'] },
  { id: 'mercedes-gle', brand: 'Mercedes-Benz', model: 'GLE', years: '2015-2026', category: 'Внедорожник', aliases: ['мерседес gle'] },
  { id: 'lada-vesta', brand: 'Lada', model: 'Vesta', years: '2015-2026', category: 'Легковой', aliases: ['лада веста'] },
  { id: 'lada-granta', brand: 'Lada', model: 'Granta', years: '2011-2026', category: 'Легковой', aliases: ['лада гранта'] },
  { id: 'lada-niva', brand: 'Lada', model: 'Niva Travel', years: '2009-2026', category: 'Внедорожник', aliases: ['нива', 'niva'] },
  { id: 'renault-duster', brand: 'Renault', model: 'Duster', years: '2011-2026', category: 'Кроссовер', aliases: ['рено дастер'] },
  { id: 'volkswagen-polo', brand: 'Volkswagen', model: 'Polo', years: '2010-2026', category: 'Легковой', aliases: ['vw polo', 'фольксваген поло'] },
  { id: 'volkswagen-tiguan', brand: 'Volkswagen', model: 'Tiguan', years: '2011-2026', category: 'Кроссовер', aliases: ['тигуан'] },
  { id: 'nissan-qashqai', brand: 'Nissan', model: 'Qashqai', years: '2010-2026', category: 'Кроссовер', aliases: ['кашкай'] },
  { id: 'nissan-xtrail', brand: 'Nissan', model: 'X-Trail', years: '2007-2026', category: 'Кроссовер', aliases: ['икстрейл', 'x trail'] },
];

const normalizeSearch = (value: string) =>
  value
    .toLowerCase()
    .replaceAll('ё', 'е')
    .replace(/[^a-zа-я0-9]+/g, ' ')
    .trim();

export const parseYearRange = (years: string) => {
  const [from, to] = years.split('-').map((year) => Number(year));

  return {
    from: Number.isFinite(from) ? from : 0,
    to: Number.isFinite(to) ? to : 9999,
  };
};

export const isYearInCarRange = (car: CatalogCar, year: number) => {
  const range = parseYearRange(car.years);

  return year >= range.from && year <= range.to;
};

const normalizeCarYear = (year?: string) => {
  const parsed = Number((year || '').replace(/\D/g, ''));

  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

export const searchCarCatalog = (query: string, limit = 6, year?: string) => {
  const normalized = normalizeSearch(query);

  if (!normalized) {
    return [];
  }

  const terms = [...new Set(normalized.split(' ').filter(Boolean))];
  const requestedYear = normalizeCarYear(year);

  return carCatalog
    .map((car) => {
      const aliases = (car.aliases || []).map(normalizeSearch);
      const brand = normalizeSearch(car.brand);
      const model = normalizeSearch(car.model);
      const haystack = normalizeSearch(
        [car.brand, car.model, car.years, car.category, ...(car.aliases || [])].join(' '),
      );
      const fullTitle = normalizeSearch(`${car.brand} ${car.model}`);
      const words = haystack.split(' ');
      const termScore = terms.reduce((sum, term) => {
        if (fullTitle === term || aliases.includes(term)) {
          return sum + 14;
        }

        if (brand.startsWith(term) || model.startsWith(term)) {
          return sum + 9;
        }

        if (words.some((word) => word.startsWith(term))) {
          return sum + 5;
        }

        return haystack.includes(term) ? sum + 2 : sum;
      }, 0);
      const yearScore = requestedYear && isYearInCarRange(car, requestedYear) ? 6 : 0;
      const score =
        (fullTitle === normalized ? 24 : 0) +
        (fullTitle.startsWith(normalized) ? 12 : 0) +
        (aliases.some((alias) => alias.startsWith(normalized)) ? 10 : 0) +
        (haystack.includes(normalized) ? 8 : 0) +
        termScore +
        yearScore;

      return { car, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.car.brand.localeCompare(b.car.brand))
    .slice(0, limit)
    .map((item) => item.car);
};

export const reviews = [
  {
    name: 'Олег',
    date: '21.08.2019',
    text: 'Получил именно то, что хотел. Покупкой доволен, буду рекомендовать друзьям.',
    score: '5.0',
  },
  {
    name: 'Руслан',
    date: '05.02.2023',
    text: 'Заказываю не первый раз. Пленка пришла быстро, качество на высоте.',
    score: '5.0',
  },
  {
    name: 'Вадим',
    date: '12.07.2024',
    text: 'Все оплатил, прислали в быстрые сроки. Тонировка просто класс.',
    score: '5.0',
  },
];

export const glassOptions = [
  'Два передних',
  'Два задних',
  'Стекло багажника',
  'Лобовое стекло',
];

export const installOptions = ['Лента', 'Магниты', 'Водный раствор'];

export const phone = import.meta.env.VITE_PUBLIC_PHONE || '+79376670017';

export const videoReviews = [
  {
    title: 'Видео отзыв GENERAL 1',
    src: 'https://rutube.ru/play/embed/464aad5a79965cdbec6341b079648bd9/',
  },
  {
    title: 'Видео отзыв GENERAL 2',
    src: 'https://rutube.ru/play/embed/63f7936a5becbd749c4d8be2c2c30d95/',
  },
  {
    title: 'Видео отзыв GENERAL 3',
    src: 'https://rutube.ru/play/embed/ce67b07b2e7e3a4eeadafad50f2a3d66/',
  },
];

export const installVideos = [
  {
    title: 'Установка жесткой съемной тонировки',
    src: 'https://rutube.ru/play/embed/655207b1da015c6ad2362102675882e4/',
  },
  {
    title: 'Монтаж GENERAL на автомобиль',
    src: 'https://rutube.ru/play/embed/eda713f5e484f1ac28d77dfa8e8170db/',
  },
];
