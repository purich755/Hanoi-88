'use client';
import { useEffect } from 'react';
import { loadAnim, reducedMotion } from '@/lib/anim';
import { asset } from '@/lib/base';
import s from './Hero.module.css';

// WebGL первого экрана: миска из фото кафе становится объёмной по карте глубины (Depth Anything),
// над бульоном поднимается пар (fbm-шум). Наклон за курсором, на телефоне — само покачивание.
// Скролл: камера проходит сквозь буквы, миска приподнимается, карточка уходит вглубь,
// а следующая секция наезжает листом (pinSpacing:false + margin-top у секции «Слои»).
const RECT = [0.15 / 1.3, 0, 1.15 / 1.3, 1 / 1.9]; // миска внутри холста (uv, y вверх)

const VS = `attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;
const FS = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uImg, uDepth;
uniform vec2 uMouse;
uniform float uTime, uSteam, uAspect;
uniform vec4 uRect;
float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for(int i=0;i<5;i++){ s += a*n(p); p = p*2.03 + 17.1; a *= .5; } return s; }
void main(){
  vec4 col = vec4(0.);
  vec2 b = (vUv - uRect.xy) / (uRect.zw - uRect.xy);
  if (b.x > -.05 && b.x < 1.05 && b.y > -.05 && b.y < 1.05) {
    vec2 tuv = vec2(b.x, 1. - b.y);
    vec2 off = uMouse * vec2(-.032, .026);
    vec2 p = tuv;
    for (int i = 0; i < 5; i++) { float d = texture2D(uDepth, p).r; p = tuv + off * (d - .5); }
    if (p.x > 0. && p.x < 1. && p.y > 0. && p.y < 1.) {
      col = texture2D(uImg, p);
      float d = texture2D(uDepth, p).r;
      col.rgb += smoothstep(.72, 1., d) * (.10 + .08 * uMouse.x) * col.a;
    }
  }
  float base = uRect.y + (uRect.w - uRect.y) * .62;
  float hh = vUv.y - base;
  if (hh > -.06) {
    float hn = clamp(hh / (1. - base), 0., 1.);
    float x = (vUv.x - .5) * uAspect - uMouse.x * .10 * hn - sin(uTime * .35 + hn * 3.) * .03 * hn;
    vec2 q = vec2(x * 3.2, hh * 2.4 - uTime * .22);
    q += .55 * vec2(fbm(q * .9 + uTime * .04), fbm(q * .9 + 5.2 - uTime * .03));
    float m = fbm(q * 1.7);
    float ridge = 1. - abs(m * 2. - 1.);
    m = smoothstep(.55, .95, ridge) * .75 + smoothstep(.45, .8, m) * .45;
    float w = .14 + hn * .22;
    float mask = exp(-(x * x) / (w * w)) * smoothstep(-.04, .14, hh) * (1. - smoothstep(.15, .72, hn));
    mask *= smoothstep(0., .16, vUv.x) * smoothstep(1., .84, vUv.x) * smoothstep(1., .86, vUv.y);
    float st = clamp(m * mask * 1.05 * uSteam, 0., .9);
    col.rgb = col.rgb * (1. - st) + vec3(1., .975, .94) * st;
    col.a = col.a + st * (1. - col.a);
  }
  gl_FragColor = col;
}`;

const afterLoad = () =>
  new Promise<void>((res) => {
    const go = () => {
      const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: object) => void }).requestIdleCallback;
      ric ? ric(() => res(), { timeout: 700 }) : setTimeout(res, 100);
    };
    if (document.readyState === 'complete') go();
    else addEventListener('load', go, { once: true });
  });

export default function HeroGL() {
  useEffect(() => {
    if (reducedMotion()) return;
    const hero = document.getElementById('hero')!;
    const card = hero.querySelector<HTMLElement>('[data-hero-card]')!;
    const canvas = hero.querySelector<HTMLCanvasElement>('[data-hero-gl]')!;
    const tilt = hero.querySelector<HTMLElement>('[data-hero-tilt]')!;
    const shadow = hero.querySelector<HTMLElement>('[data-hero-shadow]')!;
    const touch = matchMedia('(hover: none)').matches;
    const st = { mx: 0, my: 0, tx: 0, ty: 0, steam: 0, boost: 0, t: 0, sy: 0 };
    let alive = true, raf = 0, visible = true, render: (() => void) | null = null;
    const cleanups: (() => void)[] = [];

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      st.tx = (e.clientX / innerWidth) * 2 - 1;
      st.ty = (e.clientY / innerHeight) * 2 - 1;
    };
    addEventListener('pointermove', onMove, { passive: true });
    cleanups.push(() => removeEventListener('pointermove', onMove));
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { rootMargin: '80px' });
    io.observe(hero);
    cleanups.push(() => io.disconnect());

    let last = performance.now(), started = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (visible) {
        st.t += dt;
        if (render && st.t - started > 0.6) st.steam = Math.min(1, st.steam + dt / 2.2);
        if (touch) { st.tx = Math.sin(st.t * 0.5) * 0.55; st.ty = Math.sin(st.t * 0.37 + 1) * 0.35; }
        const k = 1 - Math.pow(0.0025, dt);
        st.mx += (st.tx - st.mx) * k;
        st.my += (st.ty - st.my) * k;
        const bob = Math.sin(st.t * 1.1) * 5;
        tilt.style.transform = `translate3d(0,${bob.toFixed(2)}px,0) rotateX(${(-st.my * 5).toFixed(2)}deg) rotateY(${(st.mx * 7).toFixed(2)}deg)`;
        shadow.style.transform = `translateX(${(-st.mx * 14).toFixed(1)}px) scale(${(1 - bob / 140).toFixed(3)})`;
        if (render) render();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    cleanups.push(() => cancelAnimationFrame(raf));

    // ---- WebGL после загрузки: первый кадр рисует обычная картинка ----
    afterLoad().then(() => {
      if (!alive) return;
      const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!gl) return;
      const sh = (t: number, src: string) => {
        const o = gl.createShader(t)!;
        gl.shaderSource(o, src);
        gl.compileShader(o);
        return o;
      };
      const pr = gl.createProgram()!;
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
      gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(pr);
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
      gl.useProgram(pr);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const u = Object.fromEntries(['uImg', 'uDepth', 'uMouse', 'uTime', 'uSteam', 'uAspect', 'uRect'].map((k) => [k, gl.getUniformLocation(pr, k)]));
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      const load = (src: string, unit: number) =>
        new Promise<void>((res, rej) => {
          const im = new Image();
          im.onload = () => {
            const t = gl.createTexture();
            gl.activeTexture(gl.TEXTURE0 + unit);
            gl.bindTexture(gl.TEXTURE_2D, t);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
            res();
          };
          im.onerror = rej;
          im.src = src;
        });
      Promise.all([load(asset('/hero/bowl.webp'), 0), load(asset('/hero/bowl-depth.png'), 1)])
        .then(() => {
          if (!alive) return;
          gl.uniform1i(u.uImg, 0);
          gl.uniform1i(u.uDepth, 1);
          gl.uniform4f(u.uRect, RECT[0], RECT[1], RECT[2], RECT[3]);
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          render = () => {
            const dpr = Math.min(devicePixelRatio || 1, touch ? 1.5 : 1.75);
            const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
            if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform2f(u.uMouse, st.mx, st.my - st.sy * 1.3);
            gl.uniform1f(u.uTime, st.t);
            gl.uniform1f(u.uSteam, st.steam + st.boost);
            gl.uniform1f(u.uAspect, canvas.clientWidth / canvas.clientHeight);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
          };
          started = st.t;
          render();
          card.classList.add(s.glOn);
        })
        .catch(() => {});
    });

    // ---- скролл-сцена ----
    loadAnim().then(({ gsap, ScrollTrigger }) => {
      if (!alive) return;
      const next = document.getElementById('sloi');
      if (!next) return;
      document.documentElement.classList.add('hero-pinned');
      const chars = gsap.utils.toArray<HTMLElement>('[data-ch]', hero);
      const IR = { immediateRender: false };
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            endTrigger: next,
            end: 'top top',
            pin: true,
            pinSpacing: false,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        // фаза 1 (0–.44): камера проходит сквозь буквы, миска приподнимается и показывает себя сверху
        tl.fromTo(chars, { scale: 1, xPercent: 0, yPercent: 0, autoAlpha: 1, filter: 'blur(0px)' },
          { scale: 2.4, xPercent: (i: number) => (i - 2) * 95, yPercent: (i: number) => -26 - Math.abs(i - 2) * 9, filter: 'blur(14px)', autoAlpha: 0,
            duration: 0.34, ease: 'power2.in', stagger: { each: 0.02, from: 'center' }, ...IR }, 0)
          .fromTo('[data-stamp]', { y: 0, scale: 1, autoAlpha: 1, rotation: 0 }, { y: () => -innerHeight * 0.25, scale: 0.5, rotation: 210, autoAlpha: 0, duration: 0.25, ease: 'power2.in', ...IR }, 0)
          .fromTo(['[data-hero-ui]', '[data-hero-top]'], { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 30, duration: 0.18, ...IR }, 0)
          .fromTo('[data-hero-scroll]', { y: 0, scale: 1, rotationX: 0 }, { y: () => -innerHeight * 0.1, scale: 1.12, rotationX: 16, duration: 0.44, ease: 'power2.inOut', ...IR }, 0)
          .fromTo(st, { sy: 0 }, { sy: 1, duration: 0.44, ease: 'power2.inOut', ...IR }, 0)
          .fromTo(st, { boost: 0 }, { boost: 0.35, duration: 0.3, ease: 'power1.in', ...IR }, 0.05)
          // фаза 2 (.44–1): карточка уходит вглубь, лист «Слоёв» наезжает сверху
          .fromTo(card, { scale: 1, y: 0, borderRadius: 0 }, { scale: 0.86, y: () => -innerHeight * 0.06, borderRadius: 32, duration: 0.56, ease: 'none', ...IR }, 0.44)
          .fromTo('[data-hero-dim]', { opacity: 0 }, { opacity: 0.62, duration: 0.56, ease: 'power1.in', ...IR }, 0.44);
      }, hero);
      ScrollTrigger.refresh();
      cleanups.push(() => { ctx.revert(); document.documentElement.classList.remove('hero-pinned'); });
    });

    return () => { alive = false; cleanups.forEach((f) => f()); };
  }, []);
  return null;
}
