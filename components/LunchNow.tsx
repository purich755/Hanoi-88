'use client';
import { useEffect, useState } from 'react';
import { ufaNow } from './OpenStatus';
import { LUNCH_FROM, LUNCH_TO } from '@/lib/lunch';
import s from './Lunch.module.css';

const HOURS = Array.from({ length: LUNCH_TO - LUNCH_FROM + 1 }, (_, i) => LUNCH_FROM + i);

const dur = (h: number) => {
  const m = Math.max(1, Math.round(h * 60));
  const hh = Math.floor(m / 60), mm = m % 60;
  return [hh && `${hh} ч`, mm && `${mm} мин`].filter(Boolean).join(' ');
};

// Малиновая линейка из листовки, только живая: шкала 11→15 и точка «сейчас» по уфимскому времени.
// До гидратации — пустая шкала без точки, место под строку зарезервировано.
export default function LunchNow() {
  const [t, setT] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setT(ufaNow());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const on = t !== null && t >= LUNCH_FROM && t < LUNCH_TO;
  const p = t === null ? 0 : Math.min(1, Math.max(0, (t - LUNCH_FROM) / (LUNCH_TO - LUNCH_FROM)));
  const text =
    t === null ? ' '
    : on ? `Ланч идёт, до конца ${dur(LUNCH_TO - t)}`
    : t < LUNCH_FROM ? `Ланч начнётся в ${LUNCH_FROM}:00, через ${dur(LUNCH_FROM - t)}`
    : `На сегодня ланч закончился, следующий завтра с ${LUNCH_FROM}:00`;

  return (
    <div className={s.now} data-on={on || undefined} data-state={t === null ? 'wait' : on ? 'on' : 'off'}>
      <div className={s.scale} aria-hidden="true">
        <span className={s.fill} style={{ transform: `scaleX(${p})` }} />
        {HOURS.map((h) => (
          <span key={h} className={s.tick} style={{ left: `${((h - LUNCH_FROM) / (LUNCH_TO - LUNCH_FROM)) * 100}%` }}>
            <span className="num">{h}:00</span>
          </span>
        ))}
        {t !== null && <span className={s.dot} style={{ left: `${p * 100}%` }} />}
      </div>
      <p className={s.nowText} aria-live="polite">{text}</p>
    </div>
  );
}
