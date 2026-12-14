import Pic from './Pic';
import { drinks } from '@/lib/menu';
import { quotes } from '@/lib/reviews';
import RailMotion from './RailMotion';
import s from './DrinksRail.module.css';

// Стакан «Ча Чань» без фото: рисунок в цветах палитры (своего кадра этого напитка в галерее нет)
const TeaGlass = () => (
  <svg viewBox="0 0 240 320" className={s.glass} aria-hidden="true">
    <path d="M58 40h124l-14 250a14 14 0 0 1-14 13H86a14 14 0 0 1-14-13Z" fill="#f4ebdd" fillOpacity=".55" />
    <path d="M66 92h108l-10 196a10 10 0 0 1-10 9H86a10 10 0 0 1-10-9Z" fill="#e7b04a" />
    <g fill="#f8e7a8" fillOpacity=".8"><rect x="86" y="120" width="30" height="26" rx="5" transform="rotate(-12 101 133)" /><rect x="124" y="150" width="28" height="24" rx="5" transform="rotate(14 138 162)" /><rect x="96" y="200" width="26" height="22" rx="5" transform="rotate(8 109 211)" /></g>
    <g transform="translate(150 70)"><circle r="34" fill="#3e6b3a" /><circle r="28" fill="#dfe9a4" /><path d="M0 0 0-26M0 0l22-14M0 0l22 14M0 0l0 26M0 0-22 14M0 0-22-14" stroke="#f4ebdd" strokeWidth="3" /></g>
    <path d="M132 20 112 290" stroke="#2a1a14" strokeWidth="8" strokeLinecap="round" />
  </svg>
);

export default function DrinksRail() {
  return (
    <section className={`${s.sec} cv`} aria-labelledby="drinks-title">
      <div className={`wrap ${s.head}`}>
        <h2 id="drinks-title" className="h2">Бабл ти, который хвалят отдельно</h2>
        <blockquote className={s.q}>
          <p className="quote">«{quotes.bubble.text}»</p>
          <footer className="quote-by">{quotes.bubble.name}, отзыв на Яндекс Картах, {quotes.bubble.date}</footer>
        </blockquote>
      </div>

      <div className={s.rail} id="drinks-rail" role="region" aria-label="Напитки, лента прокручивается вбок" tabIndex={0}>
        <ul className={s.track}>
          {drinks.map((d) => (
            <li key={d.name} className={`${s.card} ${d.tapioca ? s.tall : ''}`}>
              <div className={s.pic} id={d.tapioca ? 'drinks-tap' : undefined}>
                {d.photo ? <Pic k={d.photo} sizes="(max-width: 767px) 70vw, 320px" /> : <TeaGlass />}
                {d.tapioca && (
                  <span className={s.pearls} aria-hidden="true">
                    {[0, 1, 2, 3, 4, 5].map((i) => <i key={i} />)}
                  </span>
                )}
              </div>
              <div className={s.meta}>
                <h3 className={s.name}>
                  {d.name}
                  {d.vn && <em lang="vi"> {d.vn}</em>}
                </h3>
                <p className={s.line}>
                  <span className="num">{d.ml} мл</span>
                  <b className="num">{d.price}&nbsp;₽</b>
                </p>
                {d.extra && <p className={s.extra}>{d.extra}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <RailMotion railId="drinks-rail" tapId="drinks-tap" grab={s.grab} armed={s.armed} fall={s.fall} />
      <p className={`wrap ${s.togo}`}>Кофе и чай можно взять с собой.</p>
    </section>
  );
}
