'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Pic from './Pic';
import { menu } from '@/lib/menu';
import type { PhotoKey } from '@/lib/photos';
import { facts } from '@/lib/facts';
import { IconArrow, IconChat } from './Icons';
import s from './MenuTabs.module.css';

export default function MenuTabs() {
  const [tab, setTab] = useState(0);
  const [photo, setPhoto] = useState<PhotoKey>(menu[0].photo);
  const tabsRef = useRef<HTMLDivElement>(null);
  const shown = useRef(new Set<PhotoKey>([menu[0].photo]));
  shown.current.add(photo);

  // активная вкладка всегда видна в ленте вкладок на телефоне
  useEffect(() => {
    const box = tabsRef.current;
    const t = box?.querySelectorAll<HTMLElement>('[role=tab]')[tab];
    if (!box || !t || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: Math.max(0, t.offsetLeft - 24), behavior: 'smooth' });
  }, [tab]);

  const pick = useCallback((i: number) => {
    setTab(i);
    setPhoto(menu[i].photo);
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const i = (tab + d + menu.length) % menu.length;
    pick(i);
    tabsRef.current?.querySelectorAll<HTMLButtonElement>('[role=tab]')[i]?.focus();
  };

  const cur = menu[tab];
  return (
    <section className={`${s.sec} cv`} aria-labelledby="menu-title" id="menu">
      <div className={`wrap ${s.grid}`}>
        <div className={s.left}>
          <h2 id="menu-title" className="h2">Что заказывают чаще всего</h2>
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

          <div className={s.photoM} aria-hidden="true">
            <Frame photo={photo} shown={shown.current} />
          </div>

          <div role="tabpanel" id={`panel-${cur.id}`} aria-labelledby={`tab-${cur.id}`} className={s.panel} key={cur.id}>
            <ul className={s.list}>
              {cur.items.map((d) => (
                <li
                  key={d.ru}
                  className={s.row}
                  tabIndex={d.photo ? 0 : undefined}
                  onMouseEnter={() => setPhoto(d.photo ?? cur.photo)}
                  onFocus={() => setPhoto(d.photo ?? cur.photo)}
                >
                  <span className={s.name}>
                    {d.ru}
                    {d.vn && <em lang="vi"> {d.vn}</em>}
                    {d.note && <small>{d.note}</small>}
                  </span>
                  <span className={s.dots} aria-hidden="true" />
                  <span className={`${s.w} num`}>{d.weight}</span>
                  <span className={`${s.p} num`}>{d.price}&nbsp;₽</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={s.more}>
            <a className="btn" href={facts.yandexMenu} target="_blank" rel="noopener">
              Полное меню и доставка <IconArrow />
            </a>
            <a className="btn btn--line" href={facts.whatsapp} target="_blank" rel="noopener">
              <IconChat /> Заказать в WhatsApp
            </a>
          </div>
          <p className={s.fine}>Цены и граммовка из меню доставки на Яндекс Картах.</p>
        </div>

        <div className={s.photoD} aria-hidden="true">
          <Frame photo={photo} shown={shown.current} />
        </div>
      </div>
    </section>
  );
}

// Все уже показанные кадры лежат стопкой, активный проявляется поверх за 0.3 с
function Frame({ photo, shown }: { photo: PhotoKey; shown: Set<PhotoKey> }) {
  return (
    <div className={s.frame}>
      {[...shown].map((k) => (
        <div key={k} className={`${s.layer} ${k === photo ? s.on : ''}`}>
          <Pic k={k} sizes="(max-width: 767px) 100vw, 40vw" />
        </div>
      ))}
    </div>
  );
}
