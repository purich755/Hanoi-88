'use client';
import { useEffect, useState, type ReactNode } from 'react';

// Рисует детей только после load + idle. Нужен для картинок второго экрана:
// иначе они стартуют вместе с фото первого экрана и отнимают у него канал.
export default function AfterLoad({ children }: { children: ReactNode }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const go = () => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: object) => void }).requestIdleCallback;
      ric ? ric(() => setOn(true), { timeout: 800 }) : setTimeout(() => setOn(true), 100);
    };
    if (document.readyState === 'complete') go();
    else addEventListener('load', go, { once: true });
  }, []);
  return on ? <>{children}</> : null;
}
