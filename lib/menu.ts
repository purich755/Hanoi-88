import type { PhotoKey } from './photos';

// Позиции, веса и цены — из меню на Яндекс Картах (раздел «Меню», версия доставки Яндекс Еды, выгружено 14.12.2026).
// Вьетнамские названия с диакритикой — только те, что напечатаны в собственном меню кафе
// (фото меню бизнес-ланча в галерее Карт) или на неоне над баром. У остальных позиций vn нет.
// TODO: подтвердить у владельца, совпадают ли цены в зале с ценами доставки (в отзыве 11.2025 фо-бо в зале 490 ₽).
export type Dish = {
  ru: string;
  vn?: string;
  weight: string;
  price: number;
  note?: string;
  photo?: PhotoKey;
};

export type MenuTab = { id: string; title: string; photo: PhotoKey; items: Dish[] };

export const menu: MenuTab[] = [
  {
    id: 'soups',
    title: 'Супы',
    photo: 'm-phobo',
    items: [
      { ru: 'Фо-бо', vn: 'Phở bò', weight: '700 г', price: 690, note: 'говядина, рисовая лапша, ростки сои', photo: 'm-phobo' },
      { ru: 'Фо-га', weight: '700 г', price: 690, note: 'с курицей на курином бульоне' },
      { ru: 'Том ям', weight: '650 г', price: 1050, note: 'кокосовый бульон, морепродукты, чили', photo: 'm-tomyam' },
      { ru: 'Бун Хай Сан', vn: 'Bún hải sản', weight: '700 г', price: 800, note: 'рисовая лапша с морепродуктами', photo: 'm-bunhaisan' },
      { ru: 'Бун Ча Ханой 88', vn: 'Bún chả', weight: '600 г', price: 720, note: 'свинина на гриле, рыбный соус' },
      { ru: 'Бун Нем', weight: '600 г', price: 740, note: 'лапша с жареными роллами', photo: 'm-bunnem' },
    ],
  },
  {
    id: 'wok',
    title: 'Вок и рис',
    photo: 'm-luclak',
    items: [
      { ru: 'Бо Сао Лук Лак', weight: '500 г', price: 890, note: 'говядина, сладкий перец, лук', photo: 'm-luclak' },
      { ru: 'Ми Сао Бо', vn: 'Mì xào bò', weight: '450 г', price: 740, note: 'жареная лапша с говядиной', photo: 'm-misao' },
      { ru: 'Ми Сао Хай Сан', weight: '450 г', price: 790, note: 'лапша с креветками и кальмаром' },
      { ru: 'Ком Чиен Хай Сан', weight: '500 г', price: 740, note: 'жареный рис с морепродуктами' },
      { ru: 'Ком Чиен Зыонг Чау', vn: 'Cơm chiên dương châu', weight: '500 г', price: 690, note: 'рис с овощами и яйцом', photo: 'm-comchien' },
      { ru: 'Рис с курицей в кисло-сладком соусе', weight: '550 г', price: 690, photo: 'm-sweetsour' },
    ],
  },
  {
    id: 'nem',
    title: 'Нэмы и закуски',
    photo: 'm-goicuon',
    items: [
      { ru: 'Гой Куон Том', vn: 'Gỏi cuốn tôm', weight: '290 г', price: 790, note: 'холодные роллы с креветкой', photo: 'm-goicuon' },
      { ru: 'Нем Ханой', weight: '250 г, 4 шт.', price: 740, note: 'жареные роллы со свининой', photo: 'm-nem' },
      { ru: 'Бань Бао с курицей', vn: 'Bánh bao', weight: '185 г', price: 340, note: 'паровой пирожок, есть со свининой', photo: 'm-banhbao' },
      { ru: 'Дау Фу Ран', weight: '180 г, 6 шт.', price: 350, note: 'жареный тофу', photo: 'm-tofu' },
      { ru: 'Том Чиен Жон', weight: '200 г, 5 шт.', price: 690, note: 'креветки в панировке', photo: 'm-tomchien' },
      { ru: 'Ханойский салат', vn: 'Nộm bò Hà Nội', weight: '200 г', price: 420, note: 'говядина, овощи, арахис' },
    ],
  },
  {
    id: 'sweet',
    title: 'Сладкое',
    photo: 'm-sweet',
    items: [
      { ru: 'Пирожок с клубникой', weight: '170 г', price: 400, note: 'рисовое тесто, джем' },
      { ru: 'Пирожок с ананасом', weight: '170 г', price: 400 },
      { ru: 'Пирожок с черникой', weight: '170 г', price: 400 },
      { ru: 'Рисовое пирожное Bánh pía', weight: '300 г, 4 шт.', price: 650, note: 'черника или ананас' },
      { ru: 'Ханойский фруктовый салат с йогуртом', weight: '600 мл', price: 840 },
    ],
  },
];

// Весы (секция 3): граммы из того же меню
export const scale: { name: string; grams: number; photo: PhotoKey }[] = [
  { name: 'Фо-бо', grams: 700, photo: 'w-phobo' },
  { name: 'Том ям', grams: 650, photo: 'w-tomyam' },
  { name: 'Бун Хай Сан', grams: 700, photo: 'w-bunhaisan' },
  { name: 'Ком Чиен Хай Сан', grams: 500, photo: 'w-comchien' },
  { name: 'Бо Сао Лук Лак', grams: 500, photo: 'w-luclak' },
];

// Напитки (секция 6). Объём и цена — из меню Карт.
export type Drink = { name: string; vn?: string; ml: number; price: number; extra?: string; photo?: PhotoKey; tapioca?: boolean };
export const drinks: Drink[] = [
  { name: 'Таро бабл ти', ml: 500, price: 650, extra: '650 мл за 740 ₽', photo: 'd-taro', tapioca: true },
  { name: 'Ханойский кофе с солёным кремом', ml: 500, price: 740, photo: 'd-salt' },
  { name: 'Вьетнамский кофе со сгущёнкой', ml: 500, price: 650, extra: 'холодный или горячий', photo: 'd-coffee' },
  { name: 'Ча Чань Ханой 88', vn: 'Trà chanh', ml: 500, price: 550, extra: 'чай с лимоном' },
  { name: 'Мохито без алкоголя', ml: 500, price: 500, extra: 'семь вкусов', photo: 'd-mojito' },
];
