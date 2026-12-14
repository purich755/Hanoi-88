// Банкетное меню — из PDF владельца «банкетное меню» (10 страниц): названия, состав, вес и цены как в нём.
// Вырезки блюд с прозрачным фоном взяты оттуда же (tools/menu-assets.py) → public/banket/<img>.webp

export type BanquetDish = {
  id: string;
  name: string;
  desc?: string;
  amount?: string;
  price: number;
  img: string;
  /** пропорции вырезки, для width/height */
  w: number;
  h: number;
  /** мелочь к столу: в ленте не показываем, только в калькуляторе */
  side?: boolean;
};

export const banquet: BanquetDish[] = [
  { id: 'bo-sao', name: 'Бо Сао Лук Лак', desc: 'Жареная говядина с луком и сладким перцем', amount: '700 г', price: 1900, img: 'bo-sao', w: 676, h: 411 },
  { id: 'ga-sao', name: 'Га Сяо Лук Лак', desc: 'Жареная курица с луком и сладким перцем', amount: '700 г', price: 1900, img: 'ga-sao', w: 706, h: 489 },
  { id: 'rolls-beef', name: 'Шашлык из роллов', desc: 'С говяжьей грудинкой и овощами', amount: '600 г', price: 1900, img: 'rolls-beef', w: 692, h: 455 },
  { id: 'rolls-pork', name: 'Шашлык из роллов', desc: 'Со свиной грудинкой', amount: '600 г', price: 1700, img: 'rolls-pork', w: 660, h: 406 },
  { id: 'bo-kube', name: 'Бо Кубе', desc: 'Мраморная говядина на гриле', amount: '550 г', price: 3600, img: 'bo-kube', w: 705, h: 452 },
  { id: 'ca-tam-muoi', name: 'Ка Там Ранг Муой', desc: 'Жареная осетрина в соли, фирменные специи вьетнамской кухни «Ханой\u00a088»', amount: '700 г', price: 8900, img: 'ca-tam-muoi', w: 785, h: 455 },
  // TODO: в PDF у этого блюда описание скопировано с соседнего («осетрина в соли»). По названию (cá tầm chiên riềng)
  // это осетрина, жаренная с калганом, — уточнить у владельца. Пока без «в соли».
  { id: 'ca-tam-rieng', name: 'Ка Там Чиен Рйенг', desc: 'Жареная осетрина, фирменные специи вьетнамской кухни «Ханой\u00a088»', amount: '700 г', price: 8900, img: 'ca-tam-rieng', w: 755, h: 452 },
  { id: 'shrimp', name: 'Том Чиен Жон', desc: 'Жареные креветки', amount: '12 шт.', price: 2300, img: 'shrimp', w: 749, h: 483 },
  { id: 'spring', name: 'Спринг-роллы с морепродуктами «Ханой»', price: 2900, img: 'spring', w: 838, h: 1118 },
  { id: 'tofu', name: 'Дау Фу Ханой 88', desc: 'Тофу', amount: '10 шт.', price: 700, img: 'tofu', w: 654, h: 482 },
  { id: 'veg-grill', name: 'Овощи на гриле', amount: '600 г', price: 900, img: 'veg-grill', w: 716, h: 484 },
  { id: 'fruit', name: 'Фруктово-овощная тарелка', price: 1800, img: 'fruit', w: 597, h: 566 },
  { id: 'salad', name: 'Салат', amount: '1 порция', price: 100, img: 'salad', w: 503, h: 356, side: true },
  { id: 'bread', name: 'Хлеб', price: 100, img: 'bread', w: 458, h: 357, side: true },
];

// Готовый сет со страницы 8: стол с котелком на плитке, бульон бун хай сан.
export const banquetSix = {
  guests: 6,
  price: 23000,
  items: ['700 г говядины', '1,2 кг рыбы', '2 тарелки кукурузы', '12 шт. тофу', '800 г креветок', '2 тарелки салата', 'бульон бун хай сан'],
};
