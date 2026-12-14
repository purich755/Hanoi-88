'use client';
import { useEffect } from 'react';
import { loadAnim, reducedMotion } from '@/lib/anim';

// Кольцо стаканов: угол = скролл + перетаскивание (с инерцией) + шаги кнопками.
// Каждый кадр считаем, какой стакан смотрит на нас: он ярче, остальные гаснут к задней стороне.
export default function OrbitMotion({ count, unique }: { count: number; unique: number }) {
  useEffect(() => {
    const sec = document.getElementById('napitki')!;
    const stage = sec.querySelector<HTMLElement>('[data-orbit]')!;
    const ring = sec.querySelector<HTMLElement>('[data-ring]')!;
    const cups = [...sec.querySelectorAll<HTMLElement>('[data-cup]')];
    const caps = [...sec.querySelectorAll<HTMLElement>('[data-cap]')];
    const step = 360 / count;
    const reduced = reducedMotion();
    let scrollRot = 0, drag = 0, vel = 0, target = 0, goal = 0, front = -1, raf = 0, visible = false, down = false, lastX = 0;
    let kill = () => {};

    const setFront = (i: number) => {
      if (i === front) return;
      front = i;
      caps.forEach((c, k) => {
        const on = k === i % unique;
        c.toggleAttribute('data-on', on);
        c.setAttribute('aria-hidden', String(!on));
      });
    };

    const frame = () => {
      if (!down) { drag += vel; vel *= 0.92; }
      // кнопки двигают цель на один стакан, кольцо догоняет её плавно
      target += (goal - target) * 0.12;
      const angle = scrollRot + drag + target;
      ring.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${angle.toFixed(2)}deg)`;
      let best = 0, bestF = -2;
      cups.forEach((c, i) => {
        const f = Math.cos(((i * step + angle) * Math.PI) / 180);
        c.style.setProperty('--f', f.toFixed(3));
        if (f > bestF) { bestF = f; best = i; }
      });
      setFront(best);
      if (visible) raf = requestAnimationFrame(frame);
    };
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { rootMargin: '100px' });
    io.observe(sec);

    const prev = sec.querySelector<HTMLButtonElement>('[data-orbit-prev]')!;
    const next = sec.querySelector<HTMLButtonElement>('[data-orbit-next]')!;
    const onPrev = () => { goal += step; start(); };
    const onNext = () => { goal -= step; start(); };
    prev.addEventListener('click', onPrev);
    next.addEventListener('click', onNext);

    const onDown = (e: PointerEvent) => { down = true; lastX = e.clientX; vel = 0; stage.setPointerCapture(e.pointerId); stage.dataset.grab = ''; };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      drag += dx * 0.3;
      vel = dx * 0.3;
    };
    const onUp = () => { down = false; delete stage.dataset.grab; };
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);

    let alive = true;
    if (!reduced) {
      loadAnim().then(({ ScrollTrigger }) => {
        if (!alive) return;
        const st = ScrollTrigger.create({
          trigger: sec,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => { scrollRot = -self.progress * 300; start(); },
        });
        kill = () => st.kill();
      });
    }
    start();

    return () => {
      alive = false;
      kill();
      io.disconnect();
      cancelAnimationFrame(raf);
      prev.removeEventListener('click', onPrev);
      next.removeEventListener('click', onNext);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
    };
  }, [count, unique]);
  return null;
}
