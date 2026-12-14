'use client';
import { useEffect, useRef, useState } from 'react';
import Pic from './Pic';
import { menu } from '@/lib/menu';
import { facts } from '@/lib/facts';
import { quotes } from '@/lib/reviews';
import { IconArrow, IconChat } from './Icons';
import s from './MenuNight.module.css';

const grams = (w: string) => parseInt(w, 10) || 0;
const MAX = 700;

// Меню на ночном лаке. Строки большие, у каждой — граммовка полоской (тут граммы не экономят).
// На десктопе фото блюда плывёт за курсором и наклоняется по скорости мыши; на телефоне — миниатюра в строке.
export default function MenuNight() {
  const [tab, setTab] = useState(0);
  const [hover, setHover] = useState<string | null>(null);
  const sec = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const cur = menu[tab];

  // строки проявляются, когда список впервые заходит в экран
  useEffect(() => {
    const el = sec.current!;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add(s.in); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // карточка-превью за курсором: пружина + наклон по скорости
  useEffect(() => {
    if (!matchMedia('(hover: hover)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = card.current!;
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf = 0, on = false;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; if (!on) { x = tx; y = ty; } };
    const loop = () => {
      const vx = tx - x;
      x += vx * 0.14;
      y += (ty - y) * 0.14;
      const rot = Math.max(-12, Math.min(12, vx * 0.12));
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -58%) rotate(${rot.toFixed(2)}deg)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    on = true;
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);

  const pick = (i: number) => { setTab(i); setHover(null); };
  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = (tab + d + menu.length) % menu.length;
    pick(i);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[i]?.focus();
  };

  return (
    <section className={s.sec} id="menu" aria-labelledby="menu-title" ref={sec}>
      <div className="wrap">
        <div className={s.head}>
          <h2 id="menu-title" className="h2">Что заказывают чаще всего</h2>
          <p className={s.sub}>
            Здесь граммы не&nbsp;экономят: фо-бо и&nbsp;бун хай сан&nbsp;— по&nbsp;700&nbsp;граммов. Полоска у&nbsp;каждой позиции&nbsp;— её&nbsp;вес.
          </p>
        </div>
        <div className={s.tabs} role="tablist" aria-label="Разделы меню" ref={tabsRef} onKeyDown={onKey} data-lenis-prevent>
          {menu.map((m, i) => (
            <button
              key={m.id}
              role="tab"
              id={`tab-${m.id}`}
              aria-selected={i === tab}
              aria-controls={`panel-${m.id}`}
              tabIndex={i === tab ? 0 : -1}
              className={s.tab}
              onClick={() => pick(i)}
            >
              {m.title}
            </button>
          ))}
        </div>

        <ul
          className={s.list}
          role="tabpanel"
          id={`panel-${cur.id}`}
          aria-labelledby={`tab-${cur.id}`}
          key={cur.id}
          onMouseLeave={() => setHover(null)}
        >
          {cur.items.map((d, i) => {
            const g = grams(d.weight);
            return (
              <li
                key={d.ru}
                className={s.row}
                style={{ '--d': `${i * 0.06}s` } as React.CSSProperties}
                onMouseEnter={() => setHover(d.photo ?? null)}
              >
                {d.photo && (
                  <span className={s.thumb} aria-hidden="true">
                    <Pic k={d.photo} sizes="72px" />
                  </span>
                )}
                <span className={s.name}>
                  <span className={s.ru}>{d.ru}</span>
                  {d.vn && <em lang="vi" className={s.vn}>{d.vn}</em>}
                  {d.note && <small className={s.note}>{d.note}</small>}
                </span>
                <span className={s.w}>
                  <span className="num">{d.weight}</span>
                  <i className={s.bar} style={{ '--g': Math.min(1, g / MAX) } as React.CSSProperties} aria-hidden="true" />
                </span>
                <span className={`${s.p} num`}>{d.price}&nbsp;₽</span>
              </li>
            );
          })}
        </ul>

        <div className={s.foot}>
          <blockquote className={s.q}>
            <p className="quote">«{quotes.huge.text}»</p>
            <footer className="quote-by">{quotes.huge.name}, отзыв на Яндекс Картах, {quotes.huge.date}</footer>
          </blockquote>
          <div className={s.side}>
            <p className={s.sauce}>
              Острота&nbsp;— на&nbsp;ваш вкус: на&nbsp;каждом столе стоят соусы и&nbsp;специи.
            </p>
            <div className={s.btns}>
              <a className="btn btn--rice" href={facts.yandexMenu} target="_blank" rel="noopener">
                Полное меню и&nbsp;доставка <IconArrow />
              </a>
              <a className="btn btn--rice-line" href={facts.whatsapp} target="_blank" rel="noopener">
                <IconChat /> Заказать в&nbsp;WhatsApp
              </a>
            </div>
            <p className={s.fine}>Цены и&nbsp;граммовка&nbsp;— из&nbsp;меню доставки на&nbsp;Яндекс Картах.</p>
          </div>
        </div>
      </div>

      <div className={`${s.card} ${hover ? s.cardOn : ''}`} ref={card} aria-hidden="true">
        {cur.items.filter((d) => d.photo).map((d) => (
          <div key={d.photo} className={`${s.cardPic} ${hover === d.photo ? s.cardPicOn : ''}`}>
            <Pic k={d.photo!} sizes="320px" />
          </div>
        ))}
      </div>
    </section>
  );
}
