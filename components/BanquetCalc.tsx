'use client';
import { useMemo, useState } from 'react';
import { banquet, banquetSix } from '@/lib/banquet';
import { facts } from '@/lib/facts';
import { asset } from '@/lib/base';
import { IconChat, IconPhone } from './Icons';
import s from './Banquet.module.css';

const fmt = (n: number) => n.toLocaleString('ru-RU');
const SIX = { id: 'six', name: `Банкет на ${banquetSix.guests} человек`, amount: 'котелок, мясо, рыба, креветки, тофу', price: banquetSix.price, img: 'table' };
const ROWS = [SIX, ...banquet.map((d) => ({ id: d.id, name: d.name + (d.id === 'rolls-beef' ? ', говядина' : d.id === 'rolls-pork' ? ', свинина' : ''), amount: d.amount, price: d.price, img: d.img }))];
const guestsWord = (n: number) => {
  const a = n % 10, b = n % 100;
  return a === 1 && b !== 11 ? 'гость' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'гостя' : 'гостей';
};

// «Соберите стол»: блюда банкетного меню с количеством, сумма и сумма на гостя, готовый список в WhatsApp.
export default function BanquetCalc() {
  const [q, setQ] = useState<Record<string, number>>({ six: 1 });
  const [guests, setGuests] = useState(banquetSix.guests);

  const chosen = ROWS.filter((r) => q[r.id]);
  const total = useMemo(() => ROWS.reduce((t, r) => t + (q[r.id] || 0) * r.price, 0), [q]);
  const per = guests ? Math.round(total / guests / 10) * 10 : 0;

  const set = (id: string, d: number) => setQ((o) => ({ ...o, [id]: Math.max(0, Math.min(20, (o[id] || 0) + d)) }));
  const msg = [
    `Здравствуйте! Хотим банкет в «Ханой 88» на ${guests} ${guestsWord(guests)}.`,
    ...chosen.map((r) => `— ${r.name} × ${q[r.id]}`),
    total ? `По банкетному меню выходит ${fmt(total)} руб. Подскажите, на какую дату можно забронировать?` : 'Поможете собрать стол?',
  ].join('\n');

  return (
    <div className={`wrap ${s.calc}`} id="stol">
      <div className={s.calcHead}>
        <h3 className={s.calcTitle}>Соберите стол</h3>
        <p className={s.calcLead}>Выберите блюда, посчитаем сумму по банкетному меню. Готовый список отправится в WhatsApp кафе.</p>
      </div>

      <div className={s.calcGrid}>
        <div>
        <ul className={s.rows}>
          {ROWS.map((r) => {
            const n = q[r.id] || 0;
            return (
              <li key={r.id} className={s.row} data-on={n > 0 || undefined}>
                <span className={s.thumb} aria-hidden="true">
                  <img src={asset(`/banket/${r.img}-160.webp`)} alt="" loading="lazy" decoding="async" />
                </span>
                <span className={s.rowText}>
                  <span className={s.rowName}>{r.name}</span>
                  {r.amount && <span className={s.rowAmount}>{r.amount}</span>}
                </span>
                <span className={`num ${s.rowPrice}`}>{fmt(r.price)} ₽</span>
                <span className={s.step}>
                  <button type="button" onClick={() => set(r.id, -1)} disabled={!n} aria-label={`Убрать: ${r.name}`}>−</button>
                  <output className="num" aria-live="polite" aria-label={`${r.name}: ${n}`}>{n}</output>
                  <button type="button" onClick={() => set(r.id, 1)} aria-label={`Добавить: ${r.name}`}>+</button>
                </span>
              </li>
            );
          })}
        </ul>
        {/* телефон: итог липнет к низу экрана, пока листаешь блюда */}
        <a className={s.mini} href="#stol-sum" aria-hidden="true" tabIndex={-1}>
          <span><b className="num">{fmt(total)} ₽</b>{total > 0 && <> · <span className="num">{fmt(per)}</span> ₽ на гостя</>}</span>
          <span className={s.miniGo}>К итогу ↓</span>
        </a>
        </div>

        <aside className={s.sum} aria-label="Итог" id="stol-sum">
          <div className={s.guests}>
            <span className={s.sumLabel}>Гостей</span>
            <span className={s.step}>
              <button type="button" onClick={() => setGuests((g) => Math.max(2, g - 1))} aria-label="Меньше гостей">−</button>
              <output className="num" aria-live="polite">{guests}</output>
              <button type="button" onClick={() => setGuests((g) => Math.min(150, g + 1))} aria-label="Больше гостей">+</button>
            </span>
          </div>
          <p className={s.sumLabel}>По банкетному меню</p>
          <p className={s.total}><span className="num">{fmt(total)}</span> ₽</p>
          <p className={s.sumPer}>{total ? <>около <span className="num">{fmt(per)}</span> ₽ на гостя</> : 'Пока ничего не выбрано'}</p>
          <p className={s.sumCount}>
            {chosen.length ? `${chosen.length} ${chosen.length === 1 ? 'позиция' : chosen.length < 5 ? 'позиции' : 'позиций'}` : ' '}
          </p>
          <div className={s.sumActions}>
            <a className={`btn ${s.btnGold}`} href={`${facts.whatsapp}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noopener">
              <IconChat /> Отправить список в WhatsApp
            </a>
            <a className={`btn ${s.btnLine}`} href={facts.phoneHref}><IconPhone /> Позвонить</a>
          </div>
          <p className={s.sumFine}>Сумма по ценам из банкетного меню кафе. Дату, зал и детали банкета подтвердит администратор.</p>
        </aside>
      </div>
    </div>
  );
}
