import type { Metadata, Viewport } from 'next';
import { Yeseva_One, Nunito_Sans, Days_One } from 'next/font/google';
import './globals.css';
import { asset } from '@/lib/base';

const yeseva = Yeseva_One({ subsets: ['cyrillic', 'latin', 'vietnamese'], weight: '400', variable: '--f-yeseva', display: 'swap', preload: false });
// Days One — плотный округлый гротеск, как на листовке бизнес-ланча; только для секции ланча
const days = Days_One({ subsets: ['cyrillic', 'latin'], weight: '400', variable: '--f-days', display: 'swap', preload: false });
const nunito = Nunito_Sans({
  subsets: ['cyrillic', 'latin', 'vietnamese'],
  weight: ['200', '300', '400', '600', '700', '800'],
  style: ['normal', 'italic'],
  variable: '--f-nunito',
  display: 'swap',
  preload: false,
});

const SITE = 'https://purich755.github.io/Hanoi-88';
const TITLE = 'Ханой 88 — вьетнамское кафе на Карла Маркса, 30, Уфа';
const DESC = 'Фо-бо на 700 граммов, том ям, бабл ти и вьетнамский кофе в центре Уфы. Каждый день с 11:00 до 23:00, залы до 150 мест, комбо для компании.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  metadataBase: new URL(SITE),
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: 'Фо на 700 граммов в центре Уфы. Карла Маркса, 30.',
    images: [{ url: `${SITE}/og.jpg`, width: 1200, height: 630, alt: 'Миска фо-бо и надпись «Ханой 88»' }],
    locale: 'ru_RU',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [`${SITE}/og.jpg`] },
  icons: { icon: asset('/icon.svg'), apple: asset('/apple-touch-icon.png') },
};

export const viewport: Viewport = { themeColor: '#b8261c', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className={`${yeseva.variable} ${nunito.variable} ${days.variable}`}>{children}</body>
    </html>
  );
}
