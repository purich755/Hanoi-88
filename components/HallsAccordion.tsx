'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal, flushSync } from 'react-dom';
import Pic from './Pic';
import type { PhotoKey } from '@/lib/photos';
import { loadAnim, lockScroll, reducedMotion } from '@/lib/anim';
import { IconArrow, IconClose } from './Icons';
import Lanterns from './Lanterns';
import s from './HallsAccordion.module.css';

// Пять углов кафе, буквы складываются в «ХАНОЙ». Фото — фильтр «Внутри» в галерее Яндекс Карт.
const halls: { letter: string; title: string; main: PhotoKey; more: PhotoKey[] }[] = [
  { letter: 'Х', title: 'Стена фонарей', main: 'h-lanterns', more: ['x-lanterns-2', 'x-lanterns-3'] },
  { letter: 'А', title: 'У аквариума', main: 'h-aqua', more: ['x-aqua-2', 'x-aqua-3', 'x-aqua-4'] },
  { letter: 'Н', title: 'Неон над баром', main: 'h-neon', more: ['x-neon-2', 'x-neon-3', 'x-neon-4'] },
  { letter: 'О', title: 'Окна на Карла Маркса', main: 'h-window', more: ['x-window-2', 'x-window-3'] },
  { letter: 'Й', title: 'Красный зал', main: 'h-red', more: ['x-red-2', 'x-red-3'] },
];

export default function HallsAccordion() {
  const [active, setActive] = useState(0);
  const [box, setBox] = useState<number | null>(null);
  const list = useRef<HTMLUListElement>(null);
  const flip = useRef<null | ((fn: () => void) => void)>(null);

  // GSAP Flip, когда скрипты анимации доехали; до этого переход делает CSS
  useEffect(() => {
    if (reducedMotion()) return;
    let alive = true;
    loadAnim().then(({ Flip }) => {
      if (!alive || !list.current) return;
      list.current.classList.add(s.flip);
      flip.current = (fn) => {
        const root = list.current!;
        const strips = root.querySelectorAll('[data-strip]');
        const letters = root.querySelectorAll('[data-letter]');
        const a = Flip.getState(strips);
        const b = Flip.getState(letters);
        flushSync(fn);
        Flip.from(a, { duration: 0.6, ease: 'power3.inOut' });
        Flip.from(b, { duration: 0.6, ease: 'power3.inOut', scale: true });
      };
    });
    return () => { alive = false; };
  }, []);

  const go = useCallback((i: number) => {
    if (i === active) return;
    if (flip.current) flip.current(() => setActive(i));
    else setActive(i);
  }, [active]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (i + d + halls.length) % halls.length;
    go(n);
    list.current?.querySelectorAll<HTMLButtonElement>('button')[n]?.focus();
  };

  return (
    <section className={s.sec} aria-labelledby="halls-title" id="zaly">
      <div className={s.sky}>
        <Lanterns className={s.lanterns} />
        <div className={`wrap ${s.head}`}>
          <h2 id="halls-title" className="h2">Ханой ночью на&nbsp;Карла Маркса</h2>
          <p className={s.sub}>
            Фонари, неон «Phở Bò» над баром, аквариум с&nbsp;золотыми рыбками и&nbsp;панно с&nbsp;вечерним озером. Пять углов одного кафе:
            наведите на&nbsp;букву, нажмите, чтобы листать фото.
          </p>
        </div>
      </div>
      <div className={`wrap ${s.wrapList}`}>
        <ul className={s.list} ref={list}>
          {halls.map((h, i) => (
            <li key={h.letter} className={`${s.strip} ${i === active ? s.on : ''}`} data-strip>
              <button
                type="button"
                className={s.btn}
                aria-expanded={i === active}
                onMouseEnter={(e) => { if (matchMedia('(hover: hover)').matches && e.currentTarget.matches(':hover')) go(i); }}
                onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) go(i); }}
                onClick={() => (i === active ? setBox(i) : go(i))}
                onKeyDown={(e) => onKey(e, i)}
              >
                <Pic k={h.main} sizes="(max-width: 767px) 100vw, 60vw" className={s.pic} />
                <span className={s.shade} aria-hidden="true" />
                <span className={s.letter} data-letter aria-hidden="true">{h.letter}</span>
                <span className="sr-only">{h.title}{i === active ? ', открыть фото' : ''}</span>
                <span className={s.title} aria-hidden="true">{h.title}</span>
                <span className={s.more} aria-hidden="true">
                  {h.more.length + 1} фото <IconArrow />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className={`wrap ${s.cap}`}>До 150 мест, несколько залов, <span style={{ whiteSpace: 'nowrap' }}>VIP-зал</span>.</p>
      {box !== null && (
        <Lightbox
          title={halls[box].title}
          photos={[halls[box].main, ...halls[box].more]}
          onClose={() => setBox(null)}
        />
      )}
    </section>
  );
}

function Lightbox({ title, photos, onClose }: { title: string; photos: PhotoKey[]; onClose: () => void }) {
  const [i, setI] = useState(0);
  const dlg = useRef<HTMLDivElement>(null);
  const prevFocus = useRef<Element | null>(null);
  const touch = useRef<number | null>(null);
  const n = photos.length;
  const step = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    prevFocus.current = document.activeElement;
    lockScroll(true);
    dlg.current?.querySelector<HTMLButtonElement>('[data-close]')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
      else if (e.key === 'Tab' && dlg.current) {
        const f = [...dlg.current.querySelectorAll<HTMLElement>('button')];
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    addEventListener('keydown', onKey);
    return () => {
      removeEventListener('keydown', onKey);
      lockScroll(false);
      (prevFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [onClose, step]);

  return createPortal(
    <div
      className={s.lb}
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, фото ${i + 1} из ${n}`}
      ref={dlg}
      tabIndex={-1}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
      data-lenis-prevent
    >
      <figure className={s.lbFig}>
        <Pic key={photos[i]} k={photos[i]} sizes="90vw" eager className={s.lbPic} />
        <figcaption className={s.lbCap}>
          {title} <span className="num">{i + 1} / {n}</span>
        </figcaption>
      </figure>
      <button type="button" className={`${s.lbBtn} ${s.lbPrev}`} onClick={() => step(-1)} aria-label="Предыдущее фото">
        <IconArrow />
      </button>
      <button type="button" className={`${s.lbBtn} ${s.lbNext}`} onClick={() => step(1)} aria-label="Следующее фото">
        <IconArrow />
      </button>
      <button type="button" className={`${s.lbBtn} ${s.lbClose}`} onClick={onClose} aria-label="Закрыть" data-close>
        <IconClose />
      </button>
    </div>,
    document.body
  );
}
