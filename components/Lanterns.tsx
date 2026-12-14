'use client';
import { useEffect, useRef } from 'react';
import { reducedMotion } from '@/lib/anim';

// 3D-фонарики над залами: те самые красные бумажные фонари со стены кафе. Three.js грузится,
// только когда секция подходит к экрану. Фонари качаются на нитях, курсор даёт «сквозняк».
export default function Lanterns({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let alive = true, cleanup = () => {};
    const io = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const THREE = await import('three');
      const { EffectComposer } = await import('three/examples/jsm/postprocessing/EffectComposer.js');
      const { RenderPass } = await import('three/examples/jsm/postprocessing/RenderPass.js');
      const { UnrealBloomPass } = await import('three/examples/jsm/postprocessing/UnrealBloomPass.js');
      const { OutputPass } = await import('three/examples/jsm/postprocessing/OutputPass.js');
      if (!alive) return;

      const touch = matchMedia('(hover: none)').matches;
      const still = reducedMotion();
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      } catch { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, touch ? 1.25 : 1.5));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      const scene = new THREE.Scene();
      // фон и туман — цвет ночи секции; через scene.background, чтобы цветовое пространство совпало с CSS
      scene.background = new THREE.Color('#24110c');
      scene.fog = new THREE.Fog(new THREE.Color('#24110c'), 10, 26);
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
      camera.position.set(0, -0.2, 13);
      scene.add(new THREE.AmbientLight(0xffd6b0, 0.35));
      const key = new THREE.PointLight(0xffb070, 30, 30, 1.6);
      key.position.set(0, -2, 6);
      scene.add(key);

      // рёбра бумажного фонаря — полосы в текстуре свечения
      const tex = (() => {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 64;
        const g = c.getContext('2d')!;
        const grd = g.createLinearGradient(0, 0, 0, 64);
        grd.addColorStop(0, '#ff9a3c'); grd.addColorStop(0.5, '#ffd28a'); grd.addColorStop(1, '#ff9a3c');
        g.fillStyle = grd; g.fillRect(0, 0, 256, 64);
        g.fillStyle = 'rgba(90,10,0,.55)';
        for (let i = 0; i < 16; i++) g.fillRect(i * 16, 0, 2, 64);
        const t = new THREE.CanvasTexture(c);
        t.wrapS = THREE.RepeatWrapping;
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })();
      const prof: InstanceType<typeof THREE.Vector2>[] = [];
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        prof.push(new THREE.Vector2(0.08 + 0.62 * Math.pow(Math.sin(Math.PI * t), 0.7), (t - 0.5) * 1.25));
      }
      const bodyG = new THREE.LatheGeometry(prof, 40);
      const bodyM = new THREE.MeshStandardMaterial({
        color: 0xc0261b, emissive: 0xff4a1c, emissiveMap: tex, emissiveIntensity: 1.9, roughness: 0.7, side: THREE.DoubleSide,
      });
      const capG = new THREE.CylinderGeometry(0.24, 0.24, 0.1, 24);
      const capM = new THREE.MeshStandardMaterial({ color: 0xd9a032, metalness: 0.6, roughness: 0.35, emissive: 0x3a1800 });
      const tasselG = new THREE.CylinderGeometry(0.05, 0.11, 0.55, 10);
      const tasselM = new THREE.MeshStandardMaterial({ color: 0xb8261c, emissive: 0x5a0a04, roughness: 0.9 });
      const stringM = new THREE.MeshBasicMaterial({ color: 0x8a5a3a });

      const n = touch ? 7 : 12;
      type L = { g: InstanceType<typeof THREE.Group>; ph: number; w: number; amp: number };
      const lanterns: L[] = [];
      const rnd = (a: number, b: number, k: number) => a + (b - a) * ((Math.sin(k * 12.9898) * 43758.5453) % 1 + 1) % 1;
      for (let i = 0; i < n; i++) {
        const g = new THREE.Group();
        const len = rnd(1.2, 4.6, i + 1);
        const s = rnd(0.75, 1.25, i + 7);
        const lantern = new THREE.Group();
        lantern.add(new THREE.Mesh(bodyG, bodyM));
        const top = new THREE.Mesh(capG, capM); top.position.y = 0.66; lantern.add(top);
        const bot = new THREE.Mesh(capG, capM); bot.position.y = -0.66; lantern.add(bot);
        const tas = new THREE.Mesh(tasselG, tasselM); tas.position.y = -1.0; lantern.add(tas);
        lantern.scale.setScalar(s);
        lantern.position.y = -len - 0.7 * s;
        const str = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, len, 4), stringM);
        str.position.y = -len / 2;
        g.add(str, lantern);
        g.position.set(((i + 0.5) / n - 0.5) * (touch ? 9 : 22) + rnd(-0.6, 0.6, i + 3), 4.6, rnd(-8, 3, i + 11));
        scene.add(g);
        lanterns.push({ g, ph: rnd(0, 6.28, i + 5), w: rnd(0.5, 0.9, i + 9), amp: rnd(0.04, 0.09, i + 13) });
      }

      const composer = new EffectComposer(renderer);
      composer.addPass(new RenderPass(scene, camera));
      const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 1.1, 0.75, 0.32);
      composer.addPass(bloom);
      composer.addPass(new OutputPass());

      const size = () => {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        renderer.setSize(w, h, false);
        composer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      size();
      const ro = new ResizeObserver(size);
      ro.observe(canvas);

      let wind = 0, windT = 0, t = 0, last = performance.now(), raf = 0, visible = true;
      const onMove = (ev: PointerEvent) => {
        const r = canvas.getBoundingClientRect();
        if (ev.clientY < r.top || ev.clientY > r.bottom) return;
        windT = ((ev.clientX - r.left) / r.width - 0.5) * 0.35;
      };
      addEventListener('pointermove', onMove, { passive: true });
      const vio = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) { last = performance.now(); loop(); } });
      vio.observe(canvas);
      function loop() {
        cancelAnimationFrame(raf);
        if (!visible) return;
        const now = performance.now();
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!still) t += dt;
        windT *= 0.985;
        wind += (windT - wind) * 0.04;
        lanterns.forEach((l) => {
          l.g.rotation.z = Math.sin(t * l.w + l.ph) * l.amp + wind;
          l.g.rotation.x = Math.cos(t * l.w * 0.8 + l.ph) * l.amp * 0.6;
          l.g.children[1].rotation.y = t * 0.15 + l.ph;
        });
        composer.render();
        if (!still) raf = requestAnimationFrame(loop);
      }
      loop();
      canvas.dataset.on = '';
      cleanup = () => {
        cancelAnimationFrame(raf);
        removeEventListener('pointermove', onMove);
        ro.disconnect();
        vio.disconnect();
        composer.dispose();
        renderer.dispose();
      };
    }, { rootMargin: '600px' });
    io.observe(canvas);
    return () => { alive = false; io.disconnect(); cleanup(); };
  }, []);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
