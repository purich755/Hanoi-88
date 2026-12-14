'use client';
// GSAP, ScrollTrigger, Flip и Lenis приезжают отдельным чанком после load + idle:
// первый экран рисуется чистым CSS и не ждёт скриптов анимации.
type Mods = {
  gsap: typeof import('gsap').gsap;
  ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
  Flip: typeof import('gsap/Flip').Flip;
};

let mods: Promise<Mods> | null = null;
let lenis: import('lenis').default | null = null;

const afterLoad = () =>
  new Promise<void>((res) => {
    const idle = () => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: object) => void }).requestIdleCallback;
      if (ric) ric(() => res(), { timeout: 900 });
      else setTimeout(res, 120);
    };
    if (document.readyState === 'complete') idle();
    else addEventListener('load', idle, { once: true });
  });

export const reducedMotion = () => typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export function loadAnim(): Promise<Mods> {
  if (!mods)
    mods = afterLoad().then(async () => {
      const [{ gsap }, { ScrollTrigger }, { Flip }] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('gsap/Flip'),
      ]);
      gsap.registerPlugin(ScrollTrigger, Flip);
      // для проверки сцен из консоли (в фоновой вкладке rAF душится — двигаем ticker руками)
      Object.assign(window as object, { __gsap: gsap, __st: ScrollTrigger });
      if (!reducedMotion()) {
        const { default: Lenis } = await import('lenis');
        lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((t) => lenis?.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
        ScrollTrigger.addEventListener('refresh', () => lenis?.resize());
        (window as unknown as { __lenis: unknown }).__lenis = lenis;
      }
      return { gsap, ScrollTrigger, Flip };
    });
  return mods;
}

export const getLenis = () => lenis;

export function scrollToEl(el: HTMLElement) {
  if (lenis) lenis.scrollTo(el, { duration: 1.3 });
  else el.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'start' });
}

export function lockScroll(on: boolean) {
  if (lenis) (on ? lenis.stop() : lenis.start());
  document.body.style.overflow = on ? 'hidden' : '';
}

/** Один раз, когда элемент заходит в экран. */
export function onceVisible(el: Element, cb: () => void, threshold = 0.35) {
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); cb(); } }),
    { threshold }
  );
  io.observe(el);
  return () => io.disconnect();
}
