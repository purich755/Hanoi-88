'use client';
import { useEffect } from 'react';
import { onceVisible, reducedMotion } from '@/lib/anim';

// Перетаскивание ленты напитков с инерцией и оседание тапиоки. Разметку рисует сервер (DrinksRail).
export default function RailMotion({ railId, tapId, grab, armed, fall }: { railId: string; tapId: string; grab: string; armed: string; fall: string }) {
  // Лента тянется мышью с инерцией; на тач-экранах работает родная прокрутка
  useEffect(() => {
    const el = document.getElementById(railId);
    if (!el) return;
    let down = false, moved = 0, lastX = 0, lastT = 0, v = 0, raf = 0;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = 0; lastX = e.clientX; lastT = performance.now(); v = 0;
      cancelAnimationFrame(raf);
      el.classList.add(grab);
      e.preventDefault();
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - lastX, now = performance.now();
      el.scrollLeft -= dx;
      moved += Math.abs(dx);
      v = (-dx / Math.max(1, now - lastT)) * 16;
      lastX = e.clientX; lastT = now;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      el.classList.remove(grab);
      const glide = () => {
        if (Math.abs(v) < 0.3) return;
        el.scrollLeft += v;
        v *= 0.94;
        raf = requestAnimationFrame(glide);
      };
      if (!reducedMotion()) raf = requestAnimationFrame(glide);
    };
    const onClick = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
    const noDrag = (e: Event) => e.preventDefault();
    el.addEventListener('pointerdown', onDown);
    addEventListener('pointermove', onMove);
    addEventListener('pointerup', onUp);
    el.addEventListener('click', onClick, true);
    el.addEventListener('dragstart', noDrag);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', onDown);
      removeEventListener('pointermove', onMove);
      removeEventListener('pointerup', onUp);
      el.removeEventListener('click', onClick, true);
      el.removeEventListener('dragstart', noDrag);
    };
  }, []);

  // Шарики тапиоки оседают один раз, когда карточка бабл ти заходит в экран
  useEffect(() => {
    const el = document.getElementById(tapId);
    if (!el || reducedMotion()) return;
    el.classList.add(armed);
    return onceVisible(el, () => el.classList.add(fall), 0.5);
  }, []);

  return null;
}
