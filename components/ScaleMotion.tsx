'use client';
import { useEffect } from 'react';
import { onceVisible, reducedMotion } from '@/lib/anim';

// Досчёт граммов и выезд плашек. Разметку рисует сервер (WeightScale).
export default function ScaleMotion({ id, armed, on }: { id: string; armed: string; on: string }) {
  // Цифры граммов досчитываются от нуля один раз при входе в экран (0.8 с)
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el || reducedMotion()) return;
    const nums = [...el.querySelectorAll<HTMLElement>('[data-g]')];
    nums.forEach((n) => (n.textContent = '0'));
    el.classList.add(armed);
    return onceVisible(el, () => {
      el.classList.add(on);
      const t0 = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - t0) / 800);
        const e = 1 - Math.pow(1 - k, 3);
        nums.forEach((n) => (n.textContent = String(Math.round(Number(n.dataset.g) * e))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, []);

  return null;
}
