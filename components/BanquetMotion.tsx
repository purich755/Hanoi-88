'use client';
import { useEffect } from 'react';
import { loadAnim, reducedMotion } from '@/lib/anim';

// Десктоп: книга закрепляется, страницы едут вбок; блюда въезжают с поворотом быстрее текста (параллакс),
// серые плашки цен выдвигаются от края листа, когда страница доходит до центра. Телефон: блюда въезжают
// со своей стороны, плашки — от края.
export default function BanquetMotion() {
  useEffect(() => {
    const sec = document.querySelector<HTMLElement>('[data-banquet]');
    if (!sec) return;
    let ctx: { revert: () => void } | null = null;
    let alive = true;
    loadAnim().then(({ gsap, ScrollTrigger }) => {
      if (!alive || reducedMotion()) return;
      ctx = gsap.context(() => {
        const title = sec.querySelector('[data-bq-title]');
        gsap.fromTo(title, { letterSpacing: '0.42em', opacity: 0 }, {
          letterSpacing: '0.12em', opacity: 1, duration: 1.6, ease: 'power3.out',
          scrollTrigger: { trigger: title, start: 'top 85%', once: true },
        });

        const mm = gsap.matchMedia();
        mm.add('(min-width: 1024px)', () => {
          const book = sec.querySelector<HTMLElement>('[data-bq-book]')!;
          const track = sec.querySelector<HTMLElement>('[data-bq-track]')!;
          const pages = [...sec.querySelectorAll<HTMLElement>('[data-bq-page]')];
          const count = sec.querySelector<HTMLElement>('[data-bq-count]')!;
          const dist = () => pages[pages.length - 1].offsetLeft + pages[pages.length - 1].offsetWidth - innerWidth;
          const tween = gsap.to(track, {
            x: () => -dist(),
            ease: 'none',
            scrollTrigger: {
              trigger: book,
              start: 'top top',
              end: () => `+=${dist()}`,
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (st) => {
                const i = Math.min(pages.length, Math.round(st.progress * (pages.length - 1)) + 1);
                count.textContent = String(i).padStart(2, '0');
              },
            },
          });
          pages.forEach((page) => {
            page.querySelectorAll<HTMLElement>('[data-bq-dish]').forEach((dish, di) => {
              const img = dish.querySelector('[data-bq-img]');
              const bar = dish.querySelector('[data-bq-bar]');
              const side = di ? 1 : -1;
              gsap.fromTo(img, { xPercent: 9, rotate: 5 * side, scale: 0.94 }, {
                xPercent: -6, rotate: -2 * side, scale: 1.03, ease: 'none',
                scrollTrigger: { trigger: page, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
              });
              gsap.fromTo(bar, { xPercent: side * -100 }, {
                xPercent: 0, ease: 'power2.out',
                scrollTrigger: { trigger: page, containerAnimation: tween, start: 'left 85%', end: 'left 35%', scrub: true },
              });
            });
          });
        });
        mm.add('(max-width: 1023px)', () => {
          sec.querySelectorAll<HTMLElement>('[data-bq-dish]').forEach((dish, i) => {
            const side = i % 2 ? 1 : -1;
            const st = { trigger: dish, start: 'top 82%', once: true };
            gsap.from(dish.querySelector('[data-bq-img]'), { xPercent: side * 30, rotate: side * 8, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: st });
            gsap.from(dish.querySelector('[data-bq-bar]'), { xPercent: -side * 100, duration: 0.9, delay: 0.2, ease: 'power3.out', scrollTrigger: st });
          });
        });
      }, sec);
    });
    return () => { alive = false; ctx?.revert(); };
  }, []);
  return null;
}
