'use client';
import { useEffect } from 'react';
import { loadAnim, reducedMotion } from '@/lib/anim';

// Скролл-сцена «Слоёв»: стопка из вид-сверху поворачивается в изометрию, слои разъезжаются по высоте,
// подписи приклеены к своим слоям (позиция считается из прямоугольников повёрнутых слоёв каждый кадр).
export default function LayersMotion() {
  useEffect(() => {
    if (reducedMotion()) return;
    let alive = true, kill = () => {};
    loadAnim().then(({ gsap, ScrollTrigger }) => {
      if (!alive) return;
      const sec = document.getElementById('sloi')!;
      const stage = sec.querySelector<HTMLElement>('[data-stage]')!;
      const stack = sec.querySelector<HTMLElement>('[data-stack]')!;
      const spin = sec.querySelector<HTMLElement>('[data-spin]')!;
      const pls = gsap.utils.toArray<HTMLElement>('[data-pl]', sec);
      const labs = gsap.utils.toArray<HTMLElement>('[data-lab]', sec);
      const lines = gsap.utils.toArray<HTMLElement>('[data-line]', sec);
      const S = () => stack.offsetWidth;

      const place = () => {
        if (Number(gsap.getProperty(labs[0], 'autoAlpha')) <= 0.001 && Number(gsap.getProperty(labs[3], 'autoAlpha')) <= 0.001) return;
        const sr = stage.getBoundingClientRect();
        const narrow = sr.width < 520;
        pls.forEach((p, i) => {
          const r = p.getBoundingClientRect();
          const lab = labs[i];
          const ax = r.left - sr.left + r.width * (narrow ? 0.62 : 0.7);
          const ay = r.top - sr.top + r.height * 0.5;
          const lw = lab.offsetWidth;
          let lx = Math.max(ax + (narrow ? 18 : 56), sr.width * (narrow ? 0.62 : 0.8));
          lx = Math.min(lx, (narrow ? sr.width + 4 : document.documentElement.clientWidth - sr.left - 12) - lw);
          lab.style.left = `${lx.toFixed(1)}px`;
          lab.style.top = `${(ay - (narrow ? lab.offsetHeight * 0.5 : lab.offsetHeight * 0.32)).toFixed(1)}px`;
          lab.style.setProperty('--lw', `${Math.max(0, lx - ax).toFixed(1)}px`);
        });
      };

      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut' },
          scrollTrigger: { trigger: sec, start: 'top top', end: '+=230%', pin: true, scrub: 1, invalidateOnRefresh: true, onUpdate: place, onRefresh: place },
        });
        // вид сверху → изометрия
        tl.fromTo(stack, { rotationX: 0, scale: 1, y: 0 }, { rotationX: 58, scale: 0.8, y: () => S() * 0.16, duration: 0.3 }, 0)
          .fromTo(spin, { rotationZ: 0 }, { rotationZ: -32, duration: 0.3 }, 0);
        // слои поднимаются по высоте: зелень выше всех
        pls.slice(1).forEach((p, k) => {
          tl.fromTo(p, { z: 0 }, { z: () => S() * (stage.offsetWidth < 520 ? 0.3 : 0.2) * (k + 1), duration: 0.32, immediateRender: false }, 0.16);
        });
        tl.fromTo(labs, { autoAlpha: 0, x: -14 }, { autoAlpha: 1, x: 0, duration: 0.1, stagger: 0.03, ease: 'power2.out', immediateRender: false }, 0.42)
          .fromTo(lines, { scaleX: 0 }, { scaleX: 1, duration: 0.1, stagger: 0.03, ease: 'power2.out', immediateRender: false }, 0.44)
          // пауза с медленным доворотом, чтобы разглядеть
          .fromTo(spin, { rotationZ: -32 }, { rotationZ: -50, duration: 0.26, ease: 'none', immediateRender: false }, 0.54)
          // сборка обратно в вид сверху
          .to(labs, { autoAlpha: 0, duration: 0.06 }, 0.8)
          .to(pls.slice(1), { z: 0, duration: 0.16 }, 0.82)
          .to(stack, { rotationX: 0, scale: 1, y: 0, duration: 0.18 }, 0.82)
          .to(spin, { rotationZ: 0, duration: 0.18 }, 0.82);
        gsap.ticker.add(place);
      }, sec);
      kill = () => { gsap.ticker.remove(place); ctx.revert(); };
      ScrollTrigger.refresh();
    });
    return () => { alive = false; kill(); };
  }, []);
  return null;
}
