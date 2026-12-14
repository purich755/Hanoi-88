'use client';
import { useEffect } from 'react';
import { loadAnim, reducedMotion } from '@/lib/anim';

// Анимация Exploded view. Разметку рисует сервер (ExplodedBowl), здесь только GSAP.
export default function BowlMotion({ id }: { id: string }) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el || reducedMotion()) return;
    let kill = () => {};
    let alive = true;
    loadAnim().then(({ gsap, ScrollTrigger }) => {
      if (!alive) return;
      const ctx = gsap.context(() => {
        const stage = el.querySelector<HTMLElement>('[data-stage]')!;
        const pieces = gsap.utils.toArray<HTMLElement>('[data-piece]', el);
        const caps = gsap.utils.toArray<HTMLElement>('[data-cap]', el);
        const lines = gsap.utils.toArray<HTMLElement>('[data-line]', el);
        const list = gsap.utils.toArray<HTMLElement>('[data-li]', el);
        const photo = el.querySelector('[data-photo]');
        const price = el.querySelector('[data-price]');

        const toCenter = (p: HTMLElement) => {
          const sr = stage.getBoundingClientRect();
          const r = p.getBoundingClientRect();
          return {
            x: sr.left + sr.width / 2 - (r.left + r.width / 2) + Number(gsap.getProperty(p, 'x')),
            y: sr.top + sr.height / 2 - (r.top + r.height / 2) + Number(gsap.getProperty(p, 'y')),
          };
        };

        gsap.set(pieces, {
          x: (i, p) => toCenter(p).x,
          y: (i, p) => toCenter(p).y,
          scale: 0.3,
          rotation: (i) => Number(pieces[i].dataset.spin),
          autoAlpha: 0,
        });
        gsap.set(lines, { scaleX: 0 });
        gsap.set(caps, { autoAlpha: 0, x: (i) => (caps[i].closest<HTMLElement>('[data-piece]')!.dataset.side === 'l' ? 14 : -14) });
        gsap.set(list, { color: '#6b544a' });
        gsap.set(price, { autoAlpha: 0, y: 24 });

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: '+=300%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(photo, { scale: 0.74, opacity: 0.3, duration: 0.16, ease: 'power1.inOut' }, 0)
          .to(pieces, { x: 0, y: 0, scale: 1, rotation: 0, autoAlpha: 1, duration: 0.36, ease: 'power2.out', stagger: 0.02 }, 0.03)
          .to(lines, { scaleX: 1, duration: 0.16, stagger: 0.02 }, 0.3)
          .to(caps, { autoAlpha: 1, x: 0, duration: 0.14, stagger: 0.02 }, 0.36)
          .to(list, { color: '#2a1a14', duration: 0.2, stagger: 0.03 }, 0.3)
          // 0.6–0.85: пауза, всё разобрано и подписано
          .to(caps, { autoAlpha: 0, duration: 0.05 }, 0.85)
          .to(lines, { scaleX: 0, duration: 0.05 }, 0.85)
          .to(pieces, {
            x: (i, p) => toCenter(p).x,
            y: (i, p) => toCenter(p).y,
            scale: 0.3,
            rotation: (i) => -Number(pieces[i].dataset.spin),
            autoAlpha: 0,
            duration: 0.12,
            ease: 'power2.in',
          }, 0.86)
          .to(photo, { scale: 1, opacity: 1, duration: 0.1, ease: 'power2.out' }, 0.9)
          .to(price, { autoAlpha: 1, y: 0, duration: 0.07 }, 0.93)
          .to({}, { duration: 0.02 });
        ScrollTrigger.refresh();
      }, el);
      kill = () => ctx.revert();
    });
    return () => { alive = false; kill(); };
  }, []);

  return null;
}
