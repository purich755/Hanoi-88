// Факты о заведении. Источник у каждой строки; всё, что не подтверждено, помечено TODO.
export const facts = {
  name: 'Ханой 88',
  // Яндекс Карты + 2ГИС
  address: 'Уфа, ул. Карла Маркса, 30',
  street: 'Карла Маркса, 30',
  // Яндекс Карты: ежедневно 11:00–23:00.
  // TODO: подтвердить у владельца — в одном посте Telegram встречалось открытие в 10:00.
  open: 11,
  close: 23,
  hoursText: 'Каждый день с 11:00 до 23:00',
  // Яндекс Карты
  phone: '+7 960 399-18-88',
  phoneHref: 'tel:+79603991888',
  whatsapp: 'https://wa.me/79603991888',
  // 2ГИС
  telegram: 'https://t.me/hanoi_88_ufa',
  telegramName: '@hanoi_88_ufa',
  yandexMenu: 'https://yandex.ru/maps/org/khanoy_88/178500770997/menu/',
  yandexRoute: 'https://yandex.ru/maps/?rtext=~54.730497,55.943378&rtt=auto',
  // state-view Яндекс Карт: ближайшая остановка
  stop: 'Остановка «Столетие Башавтотранс» в 47 метрах',
  coords: { lat: 54.730497, lon: 55.943378 },
} as const;

// Удобства: Яндекс Карты (features) + 2ГИС
export const amenities = ['Wi-Fi', 'можно с ноутбуком', 'оплата картой и по QR', 'кофе с собой', 'доставка'];
