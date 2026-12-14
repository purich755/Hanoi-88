// Дословные цитаты из отзывов на Яндекс Картах (имя автора как на Картах, дата отзыва).
export type Quote = { text: string; name: string; date: string };

export const quotes = {
  rice: { text: 'Брать рис к большой порции фобо было ошибкой)', name: 'Николай', date: '15 июня 2025' },
  huge: { text: 'Порции огромные, наедаешься за глаза.', name: 'Малика Альбертовна', date: '13 декабря 2025' },
  bubble: { text: 'Бабл Ти шикарный, вкуснее в Уфе точно не пробовали.', name: 'Евгений Шишкин', date: '4 апреля 2025' },
  sauces: { text: 'Специи и соусы в наличии.', name: 'Ruslan Aupov', date: '18 июля 2025' },
} satisfies Record<string, Quote>;
