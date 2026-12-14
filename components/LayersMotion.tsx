'use client';
import { useEffect } from 'react';
import { loadAnim, reducedMotion } from '@/lib/anim';

type Spot = { x: number; y: number; r: number };

// Скролл-сцена «Что в миске»: миска медленно поворачивается, затемнение с «окном» переезжает
// от ингредиента к ингредиенту. Подпись-пилюля каждый кадр ставится снаружи от кольца-маркера.
export default function LayersMotion({ spots }: { spots: Spot[] }) {
  useEffect(() => {
    if (reducedMotion()) return;
    let alive = true, kill = () => {};
    loadAnim().then(({ gsap, ScrollTrigger }) => {
      if (!alive) return;
      const sec = document.getElementById('sloi')!;
      const stage = sec.querySelector<HTMLElement>('[data-stage]')!;
      const spin = sec.querySelector<HTMLElement>('[data-spin]')!;
      const ring = sec.querySelector<HTMLElement>('[data-ring]')!;
      const tag = sec.querySelector<HTMLElement>('[data-tag]')!;
      const items = [...sec.querySelectorAll<HTMLElement>('[data-step-item]')];
      const tags = [...sec.querySelectorAll<HTMLElement>('[data-tag-item]')];
      // середины переездов прожектора — в эти моменты меняется активный пункт
      const mids = [0.05, 0.32, 0.52, 0.72];
      let cur = -2;

      const setStep = (i: number) => {
        if (i === cur) return;
        cur = i;
        sec.toggleAttribute('data-active', i >= 0);
        items.forEach((el, k) => el.toggleAttribute('data-on', k === i));
        tags.forEach((el, k) => el.toggleAttribute('data-on', k === i));
      };

      const place = () => {
        if (cur < 0) return;
        const sr = stage.getBoundingClientRect();
        const rr = ring.getBoundingClientRect();
        const cx = rr.left + rr.width / 2 - sr.left, cy = rr.top + rr.height / 2 - sr.top;
        // направление от центра миски к маркеру: подпись выносим наружу
        let dx = cx - sr.width / 2, dy = cy - sr.height / 2;
        const len = Math.hypot(dx, dy) || 1;
        dx /= len; dy /= len;
        if (sr.width < 520) {
          // на телефоне подпись под лупой, по центру, в пределах экрана
          const w = tag.offsetWidth;
          const x = Math.max(8 - sr.left + w / 2, Math.min(cx, document.documentElement.clientWidth - sr.left - 8 - w / 2));
          tag.style.transform = `translate3d(${x.toFixed(1)}px, ${(cy + rr.height / 2 + 10).toFixed(1)}px, 0) translate(-50%, 0)`;
          return;
        }
        const off = rr.width / 2 + 12;
        const right = dx >= -0.15;
        const w = tag.offsetWidth;
        let x = cx + dx * off;
        const y = cy + dy * off;
        // не даём подписи уйти за край окна
        const maxX = document.documentElement.clientWidth - sr.left - 12;
        const minX = 12 - sr.left;
        x = right ? Math.min(x, maxX - w) : Math.max(x, minX + w);
        tag.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(${right ? '0' : '-100%'}, -50%)`;
      };

      const ctx = gsap.context(() => {
        gsap.set(spin, { '--sx': 0.5, '--sy': 0.5, '--sr': 0.5, '--dim': 0 });
        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: {
            trigger: sec,
            start: 'top top',
            end: '+=260%',
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;
              let i = -1;
              if (p < 0.9) mids.forEach((m, k) => { if (p >= m) i = k; });
              setStep(i);
            },
          },
        });
        // миска поворачивается всю сцену — медленно, как на подносе
        tl.fromTo(spin, { rotation: 0 }, { rotation: -42, ease: 'none', duration: 1 }, 0)
          .to(spin, { '--dim': 1, duration: 0.06 }, 0.02)
          .to(spin, { '--sx': spots[0].x, '--sy': spots[0].y, '--sr': spots[0].r, duration: 0.08 }, 0.01);
        spots.slice(1).forEach((p, k) => {
          tl.to(spin, { '--sx': p.x, '--sy': p.y, '--sr': p.r, duration: 0.08 }, mids[k + 1] - 0.04);
        });
        tl.to(spin, { '--dim': 0, '--sr': 0.5, '--sx': 0.5, '--sy': 0.5, duration: 0.08 }, 0.88);
        gsap.ticker.add(place);
      }, sec);
      kill = () => { gsap.ticker.remove(place); ctx.revert(); };
      ScrollTrigger.refresh();
    });
    return () => { alive = false; kill(); };
  }, [spots]);
  return null;
}
