// Свои значки в линию 1.8 px, скруглённые концы. Рисуются цветом текста.
type P = { className?: string };
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };

export const IconPhone = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6.6 3.5h2.6l1.3 4-1.9 1.3a11 11 0 0 0 6.6 6.6l1.3-1.9 4 1.3v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" />
  </svg>
);

export const IconChat = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M4.2 19.8 5.3 16A8.2 8.2 0 1 1 8.4 19l-4.2.8Z" />
    <path d="M9.4 8.8c.2 2.6 2.4 5 5.2 5.6l.9-1.2-1.6-.9-.7.6a4.5 4.5 0 0 1-2.2-2.2l.6-.7-.9-1.6-1.3.4Z" fill="currentColor" stroke="none" />
  </svg>
);

/* Метка места: «как дойти» */
export const IconRoute = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.2" />
  </svg>
);

export const IconPlane = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="m21 4-3 16-6.3-5.2L9 19l-.4-5.8L21 4Z" />
    <path d="M8.6 13.2 3 11l18-7" />
  </svg>
);

export const IconArrow = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const IconClose = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

/* Миска с палочками: используется как маркер на карте и в шапке */
export const IconBowl = ({ className }: P) => (
  <svg {...base} className={className}>
    <path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0Z" />
    <path d="M9 19.5h6" />
    <path d="M13 9.5 19.5 3M10 9.5 15 2.5" />
  </svg>
);

/* Знак: красный фонарь-круг с «88» из колец (без шрифта, чтобы не зависеть от загрузки) */
