import Pic from './Pic';
import OrbitMotion from './OrbitMotion';
import { drinks } from '@/lib/menu';
import { quotes } from '@/lib/reviews';
import s from './DrinksOrbit.module.css';

// Напитки на 3D-кольце: фирменные стаканы «Ханой 88» стоят по кругу, кольцо крутится скроллом,
// перетаскиванием и кнопками; подпись — у того стакана, что сейчас спереди.
const withPhoto = drinks.filter((d) => d.photo);
const ring = [...withPhoto, ...withPhoto]; // 8 мест на кольце
const noPhoto = drinks.filter((d) => !d.photo);

export default function DrinksOrbit() {
  return (
    <section className={s.sec} id="napitki" aria-labelledby="drinks-title">
      <div className={`wrap ${s.head}`}>
        <h2 id="drinks-title" className="h2">Бабл ти, который хвалят отдельно</h2>
        <blockquote className={s.q}>
          <p className="quote">«{quotes.bubble.text}»</p>
          <footer className="quote-by">{quotes.bubble.name}, отзыв на Яндекс Картах, {quotes.bubble.date}</footer>
        </blockquote>
      </div>

      <div className={s.stage} data-orbit aria-hidden="true">
        <div className={s.tilt}>
          <div className={s.ring} data-ring>
            {ring.map((d, i) => (
              <div key={i} className={s.cup} data-cup style={{ '--a': `${i * (360 / ring.length)}deg` } as React.CSSProperties}>
                <Pic k={d.photo!} sizes="(max-width: 760px) 44vw, 260px" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={`wrap ${s.under}`}>
        <button type="button" className={s.arrow} data-orbit-prev aria-label="Предыдущий напиток">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <ul className={s.caps} aria-live="polite">
          {withPhoto.map((d, i) => (
            <li key={d.name} className={s.cap} data-cap={i} aria-hidden={i !== 0} data-on={i === 0 ? '' : undefined}>
              <h3 className={s.name}>{d.name}</h3>
              <p className={s.meta}>
                <span className="num">{d.ml} мл</span>
                <b className="num">{d.price}&nbsp;₽</b>
                {d.extra && <span>{d.extra}</span>}
              </p>
            </li>
          ))}
        </ul>
        <button type="button" className={s.arrow} data-orbit-next aria-label="Следующий напиток">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <p className={`wrap ${s.more}`}>
        {noPhoto.map((d) => (
          <span key={d.name}>
            Ещё {d.name}{d.vn && <em lang="vi"> {d.vn}</em>}, {d.extra}: <span className="num">{d.ml}&nbsp;мл</span> за <span className="num">{d.price}&nbsp;₽</span>.{' '}
          </span>
        ))}
        Кофе и&nbsp;чай можно взять с&nbsp;собой.
      </p>
      <OrbitMotion count={ring.length} unique={withPhoto.length} />
    </section>
  );
}
