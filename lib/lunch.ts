// Бизнес-ланч — из листовки владельца «БЛ 16.09.26 внутреннее» (PDF, 4 страницы).
// Страницы 1–2 и 3–4 одинаковые по составу и ценам, отличается только чай на фото: горячий или со льдом.
// Номер сета — как в листовке, по нему удобно заказывать.
// TODO: уточнить у владельца, гость выбирает чай сам или версия зависит от сезона. Пока на сайте нейтрально:
// «в листовке две версии».

export type LunchTag = 'rice' | 'soup' | 'noodle';
export type LunchSet = {
  n: number;
  price: number;
  grams?: number;
  isNew?: boolean;
  /** состав строками, как в листовке (опечатки «спринг-рол» исправлены) */
  items: string[];
  /** фото блюд слева направо, файлы public/lunch/<name>.webp */
  pics: string[];
  /** false — сет без вьетнамского чая (имбирный чай или бабл-ти уже на фото) */
  tea?: false;
  tags: LunchTag[];
};

export const LUNCH_FROM = 11;
export const LUNCH_TO = 15;
const TEA = 'Вьетнамский чай с лимоном';

export const lunch: LunchSet[] = [
  { n: 108, price: 450, grams: 500, isNew: true, items: ['Рис с курицей в кисло-сладком соусе', TEA], pics: ['d108'], tags: ['rice'] },
  { n: 109, price: 450, grams: 500, isNew: true, items: ['Рис со свининой на сковороде', TEA], pics: ['d109'], tags: ['rice'] },
  { n: 110, price: 450, grams: 500, isNew: true, items: ['Рис, куриное мясо, грибы, соус', TEA], pics: ['d110'], tags: ['rice'] },
  { n: 111, price: 590, grams: 600, items: ['Паровая булочка с начинкой: курица или свинина', 'Суп с говядиной и рисовой лапшой', TEA], pics: ['d111-soup', 'd111-bun-green'], tags: ['soup'] },
  { n: 112, price: 550, grams: 400, items: ['Жареная лапша с говядиной', 'Жареный спринг-ролл', TEA], pics: ['d112', 'roll'], tags: ['noodle'] },
  { n: 115, price: 550, grams: 600, items: ['Фо-бо', 'Жареный спринг-ролл', TEA], pics: ['d115', 'roll'], tags: ['soup'] },
  { n: 116, price: 690, items: ['Суп с рисовой лапшой, морепродуктами и зеленью', 'Жареный спринг-ролл', TEA], pics: ['d116', 'roll-2'], tags: ['soup'] },
  { n: 117, price: 700, items: ['Говядина, овощи, кисло-сладкий соус', 'Рисовая лапша с жареной свининой и зеленью', TEA], pics: ['d117', 'd117-salad'], tags: ['noodle'] },
  { n: 118, price: 800, items: ['Острый суп с морепродуктами и кокосовым молоком', 'Паровая булочка с начинкой: курица или свинина', TEA], pics: ['d118', 'bun-green'], tags: ['soup'] },
  { n: 119, price: 690, items: ['Жареный рис по-кантонски', 'Паровая булочка с начинкой: курица или свинина', TEA], pics: ['d119', 'bun-green'], tags: ['rice'] },
  { n: 128, price: 520, grams: 500, items: ['Рис с креветками в кисло-сладком соусе', TEA], pics: ['d128'], tags: ['rice'] },
  { n: 129, price: 520, grams: 500, items: ['Рис с говядиной в кисло-сладком соусе', TEA], pics: ['d129'], tags: ['rice'] },
  { n: 130, price: 450, items: ['Бабл-ти, 1 шт., холодный или горячий, 500 мл'], pics: ['d130-b', 'd130-a'], tea: false, tags: [] },
  { n: 131, price: 520, isNew: true, items: ['Рис с кальмарами и ананасами', TEA], pics: ['d131'], tags: ['rice'] },
  { n: 132, price: 690, items: ['Гой куон том: свежие спринг-роллы с креветками', 'Ча гынг: имбирный чай'], pics: ['d132', 'tea-ginger'], tea: false, tags: [] },
];

export const LUNCH_FILTERS: { key: 'all' | LunchTag | 'cheap'; label: string }[] = [
  { key: 'all', label: 'Все' },
  { key: 'rice', label: 'С рисом' },
  { key: 'soup', label: 'С супом' },
  { key: 'noodle', label: 'С лапшой' },
  { key: 'cheap', label: 'До 500 ₽' },
];
