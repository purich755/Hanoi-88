'use client';
import { useEffect } from 'react';
import { loadAnim, reducedMotion } from '@/lib/anim';

// Фильтры и чай работают сразу после гидратации (без GSAP); анимации — когда приедет GSAP:
// лучи медленно поворачиваются со скроллом, карточки «печатаются» (рамка раскрывается, ценник штампуется),
// при фильтре сетка перестраивается через Flip.
export default function LunchMotion() {
  useEffect(() => {
    const sec = document.querySelector<HTMLElement>('[data-lunch]');
    if (!sec) return;
    const cards = [...sec.querySelectorAll<HTMLElement>('[data-card]')];
    const chips = [...sec.querySelectorAll<HTMLButtonElement>('[data-filter]')];
    const teaBtns = [...sec.querySelectorAll<HTMLButtonElement>('[data-tea-btn]')];
    const grid = sec.querySelector<HTMLElement>('[data-lunch-grid]')!;
    let anim: Awaited<ReturnType<typeof loadAnim>> | null = null;
    let alive = true;
    let reveal: { kill: () => void }[] = [];

    const match = (el: HTMLElement, f: string) =>
      f === 'all' ? true : f === 'cheap' ? Number(el.dataset.price) <= 500 : (el.dataset.tags || '').split(' ').includes(f);

    const applyFilter = (f: string) => {
      // гость взялся за фильтр — появление «печатью» больше не нужно, всё показываем сразу
      if (anim && reveal.length) {
        reveal.forEach((r) => r.kill());
        reveal = [];
        anim.gsap.killTweensOf(cards);
        anim.gsap.set(cards, { clearProps: 'clipPath,transform' });
        anim.gsap.killTweensOf(sec.querySelectorAll('[data-stamp]'));
        anim.gsap.set(sec.querySelectorAll('[data-stamp]'), { clearProps: 'transform' });
      }
      const state = anim && !reducedMotion() ? anim.Flip.getState(cards) : null;
      cards.forEach((c) => (c.hidden = !match(c, f)));
      chips.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === f)));
      grid.scrollLeft = 0;
      if (state && anim) {
        anim.Flip.from(state, {
          duration: 0.55,
          ease: 'power3.inOut',
          absolute: true,
          scale: true,
          onEnter: (els) => anim!.gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.15 }),
          onLeave: (els) => anim!.gsap.to(els, { opacity: 0, scale: 0.9, duration: 0.3 }),
          // высота секции поменялась — ниже закреплённые сцены (залы, банкет) надо пересчитать
          onComplete: () => anim!.ScrollTrigger.refresh(),
        });
      } else if (anim) {
        anim.ScrollTrigger.refresh();
      }
    };

    const setTea = (v: string) => {
      sec.dataset.tea = v;
      teaBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.teaBtn === v)));
      if (anim && !reducedMotion()) {
        const slots = [...sec.querySelectorAll('[data-tea-slot]')].filter((e) => !(e.closest('[data-card]') as HTMLElement).hidden);
        anim.gsap.fromTo(slots, { scale: 0.86, rotate: -6 }, { scale: 1, rotate: 0, duration: 0.6, ease: 'back.out(2.2)', stagger: 0.025 });
      }
    };

    const onChip = (e: Event) => applyFilter((e.currentTarget as HTMLElement).dataset.filter!);
    const onTea = (e: Event) => setTea((e.currentTarget as HTMLElement).dataset.teaBtn!);
    chips.forEach((b) => b.addEventListener('click', onChip));
    teaBtns.forEach((b) => b.addEventListener('click', onTea));

    let ctx: { revert: () => void } | null = null;
    loadAnim().then((m) => {
      if (!alive) return;
      anim = m;
      if (reducedMotion()) return;
      const { gsap, ScrollTrigger } = m;
      ctx = gsap.context(() => {
        const rays = sec.querySelector('[data-rays]');
        gsap.fromTo(rays, { rotate: -8, scale: 0.85 }, {
          rotate: 10, scale: 1.08, ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true },
        });
        // прячем только то, что ещё ниже экрана: если гость пришёл по якорю, карточки не мигают
        const below = cards.filter((c) => c.getBoundingClientRect().top > innerHeight * 0.88);
        if (!below.length) return;
        gsap.set(below, { clipPath: 'inset(0 0 100% 0 round 18px)', y: 26 });
        gsap.set(below.map((c) => c.querySelector('[data-stamp]')), { scale: 0, rotate: -40 });
        reveal = ScrollTrigger.batch(below, {
          start: 'top 88%',
          once: true,
          onEnter: (els) => {
            gsap.to(els, { clipPath: 'inset(0 0 0% 0 round 18px)', y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'clipPath' });
            gsap.to(els.map((e) => e.querySelector('[data-stamp]')), {
              scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(2.6)', stagger: 0.08, delay: 0.45,
            });
          },
        });
      }, sec);
    });

    return () => {
      alive = false;
      chips.forEach((b) => b.removeEventListener('click', onChip));
      teaBtns.forEach((b) => b.removeEventListener('click', onTea));
      ctx?.revert();
    };
  }, []);
  return null;
}
