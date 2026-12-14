import { quotes } from '@/lib/reviews';
import s from './Sauces.module.css';

// Три «баночки» со стола — свои рисунки в цветах палитры.
const Chili = () => (
  <svg viewBox="0 0 120 180" aria-hidden="true">
    <rect x="44" y="6" width="32" height="20" rx="5" fill="#2a1a14" />
    <path d="M40 26h40v18c14 8 22 20 22 36v76a14 14 0 0 1-14 14H32a14 14 0 0 1-14-14V80c0-16 8-28 22-36Z" fill="#f4ebdd" />
    <path d="M24 92h72v62a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10Z" fill="#e0452f" />
    <path d="M44 112c10-14 30-12 34 2 3 10-6 24-20 30-6-10-20-18-14-32Z" fill="#7e1912" />
    <path d="M58 104c2-8 8-12 14-12" stroke="#3e6b3a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <rect x="30" y="56" width="60" height="22" rx="4" fill="#d9a032" />
    <path d="M38 67h44" stroke="#2a1a14" strokeWidth="3" strokeLinecap="round" />
  </svg>
);
const Lime = () => (
  <svg viewBox="0 0 120 180" aria-hidden="true">
    <path d="M14 96h92c0 34-20 60-46 60S14 130 14 96Z" fill="#f4ebdd" />
    <path d="M14 96h92" stroke="#2a1a14" strokeWidth="3" />
    <path d="M26 110c8 22 20 34 34 36" stroke="#d9a032" strokeWidth="3" fill="none" strokeLinecap="round" />
    <g transform="translate(36 70) rotate(-18)">
      <path d="M0 26a30 30 0 0 1 60 0Z" fill="#3e6b3a" />
      <path d="M5 26a25 25 0 0 1 50 0Z" fill="#c9df8a" />
      <path d="M30 26 12 12M30 26l0-22M30 26 48 12" stroke="#f4ebdd" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <g transform="translate(64 60) rotate(22)">
      <path d="M0 22a24 24 0 0 1 48 0Z" fill="#3e6b3a" />
      <path d="M4 22a20 20 0 0 1 40 0Z" fill="#c9df8a" />
      <path d="M24 22 10 11M24 22V5M24 22l14-11" stroke="#f4ebdd" strokeWidth="2.4" strokeLinecap="round" />
    </g>
  </svg>
);
const Fish = () => (
  <svg viewBox="0 0 120 180" aria-hidden="true">
    <rect x="48" y="4" width="24" height="18" rx="4" fill="#d9a032" />
    <path d="M50 22h20v26l22 22v84a14 14 0 0 1-14 14H42a14 14 0 0 1-14-14V70l22-22Z" fill="#b8752e" />
    <path d="M36 74h48" stroke="#f4ebdd" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
    <rect x="34" y="96" width="52" height="44" rx="6" fill="#f4ebdd" />
    <path d="M44 118c10-12 24-12 32 0-8 12-22 12-32 0Zm32 0 8-7v14Z" fill="#7e1912" />
    <circle cx="52" cy="116" r="1.8" fill="#f4ebdd" />
  </svg>
);

const jars = [
  { id: 'chili', name: 'чили', art: <Chili /> },
  { id: 'lime', name: 'лайм', art: <Lime /> },
  { id: 'fish', name: 'рыбный соус', art: <Fish /> },
];

export default function Sauces() {
  return (
    <section className={`${s.sec} cv`} aria-labelledby="sauce-title">
      <div className={`wrap ${s.grid}`}>
        <div className={s.copy}>
          <h2 id="sauce-title" className="h2">Остроту вы добавляете сами</h2>
          <p className={s.text}>
            На каждом столе стоят соусы и специи. Хочется огня, добавьте чили. Хочется кислинки, выжмите лайм.
            Не знаете, с чем есть, спросите: официанты подскажут.
          </p>
          <blockquote className={s.q}>
            <p className="quote">«{quotes.sauces.text}»</p>
            <footer className="quote-by">{quotes.sauces.name}, отзыв на Яндекс Картах, {quotes.sauces.date}</footer>
          </blockquote>
        </div>
        <ul className={s.jars}>
          {jars.map((j) => (
            <li key={j.id} className={s.jar}>
              <div className={s.tilt}>
                {j.art}
                <span className={s.drops} aria-hidden="true"><i /><i /><i /></span>
              </div>
              <span className={s.label}>{j.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
