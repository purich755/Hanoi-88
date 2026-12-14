'use client';
import { useEffect, useRef, useState } from 'react';
import Pic from './Pic';
import { pickCombo, perGuest, fmt, GRAMS_PER_GUEST } from '@/lib/combos';
import { facts } from '@/lib/facts';
import { IconChat, IconPhone } from './Icons';
import s from './GuestsCombo.module.css';

const MIN = 2, MAX = 12;
const FULL = 6000; // миска-индикатор полна при 6 кг

// Короткая анимация цифр при смене значения
function useTween(value: number, ms = 380) {
  const [v, setV] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const a = from.current, b = value;
    if (a === b) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { from.current = b; setV(b); return; }
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      const cur = Math.round(a + (b - a) * e);
      from.current = cur;
      setV(cur);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, ms]);
  return v;
}

const guestsWord = (n: number) => (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'гостя' : 'гостей');

export default function GuestsCombo() {
  const [n, setN] = useState(4);
  const pick = pickCombo(n);
  const per = perGuest(pick.price, n);
  const price = useTween(pick.price);
  const perT = useTween(per);
  const grams = useTween(pick.grams);
  const two = pick.combos.length > 1;
  const same = two && pick.combos[0].name === pick.combos[1].name;
  const title = same ? `2 × ${pick.combos[0].name}` : pick.combos.map((c) => c.name).join(' + ');
  const fill = Math.min(1, pick.grams / FULL);

  return (
    <section className={s.sec} aria-labelledby="guests-title" id="kompaniya">
      <div className={`wrap ${s.grid}`}>
        <div className={s.photo}>
          <Pic k="party" sizes="(max-width: 767px) 100vw, 40vw" alt="Длинный стол, накрытый на праздник: белые цветы и шары" />
        </div>

        <div className={s.copy}>
          <h2 id="guests-title" className="h2">Сколько вас?</h2>

          <div className={s.slider}>
            <label htmlFor="guests" className={s.count}>
              <span className="num">{n}</span> {guestsWord(n)}
            </label>
            <input
              id="guests"
              type="range"
              min={MIN}
              max={MAX}
              step={1}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              style={{ '--p': (n - MIN) / (MAX - MIN) } as React.CSSProperties}
              aria-valuetext={`${n} ${guestsWord(n)}`}
            />
            <div className={s.ticks} aria-hidden="true">
              {Array.from({ length: MAX - MIN + 1 }, (_, i) => (
                <span key={i} className="num">{i + MIN}</span>
              ))}
            </div>
          </div>

          <div className={s.result} aria-live="polite">
            <div className={s.bowl} aria-hidden="true">
              <svg viewBox="0 0 120 80">
                <defs>
                  <clipPath id="bowlClip"><path d="M6 14h108a54 54 0 0 1-108 0Z" /></clipPath>
                </defs>
                <g clipPath="url(#bowlClip)">
                  <rect x="0" y="0" width="120" height="80" fill="var(--rice)" />
                  <rect className={s.fillRect} x="0" y="14" width="120" height="66" fill="var(--broth)" style={{ transform: `scaleY(${fill})` }} />
                </g>
                <path d="M6 14h108a54 54 0 0 1-108 0Z" fill="none" stroke="var(--ink)" strokeWidth="3" />
                <path d="M74 12 104 -10M62 12 86 -14" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <p className="num">{(grams / 1000).toLocaleString('ru-RU', { maximumFractionDigits: 2 })} кг</p>
            </div>
            <div className={s.pickText}>
              <p className={s.name}>{title}</p>
              <p className={s.price}>
                <span className="num">{fmt(price)}</span> ₽
                <small> примерно <span className="num">{fmt(perT)}</span> ₽ на человека</small>
              </p>
              <ul className={s.items}>
                {pick.combos.filter((c, i) => !(same && i === 1)).map((c) => (
                  <li key={c.name}>{two && !same && <b>{c.name}: </b>}{c.items}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className={s.fine}>
            Считаем около {GRAMS_PER_GUEST} г на гостя и берём комбо из меню, ближайшее по весу. Подбор примерный. Точнее подскажут по телефону.
          </p>

          <p className={s.vip}>VIP-зал и банкеты на компанию до 150 человек. Банкетное меню и готовый стол на шестерых — <a href="#banket">ниже</a>.</p>
          {/* TODO: подтвердить у владельца. Если можно, вернуть строку: «Свой торт и фрукты можно принести». */}
          <div className={s.actions}>
            <a className="btn btn--rice" href={facts.phoneHref}><IconPhone /> Позвонить</a>
            <a className="btn btn--rice-line" href={facts.whatsapp} target="_blank" rel="noopener"><IconChat /> Написать в WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
