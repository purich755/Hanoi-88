import Pic from './Pic';
import AfterLoad from './AfterLoad';
import { scale } from '@/lib/menu';
import { quotes } from '@/lib/reviews';
import ScaleMotion from './ScaleMotion';
import s from './WeightScale.module.css';

const MAX = Math.max(...scale.map((d) => d.grams));

export default function WeightScale() {
  return (
    <section className={`${s.sec} cv`} aria-labelledby="scale-title">
      <div className="wrap">
        <h2 id="scale-title" className="h2">Здесь граммы не&nbsp;экономят</h2>
        <div id="scale-bars" className={s.scale}>
          {scale.map((d) => (
            <figure key={d.name} className={s.item} style={{ '--w': d.grams, '--k': d.grams / MAX } as React.CSSProperties}>
              <div className={s.pic}>
                <AfterLoad><Pic k={d.photo} sizes="(max-width: 767px) 64px, 96px" alt={d.name} /></AfterLoad>
              </div>
              <p className={s.grams}>
                <span className="num" data-g={d.grams}>{d.grams}</span>
                <small> г</small>
              </p>
              <i className={s.plate} aria-hidden="true" />
              <figcaption className={s.name}>{d.name}</figcaption>
            </figure>
          ))}
        </div>

        <ScaleMotion id="scale-bars" armed={s.armed} on={s.on} />
        <div className={s.quotes}>
          {[quotes.rice, quotes.huge].map((q) => (
            <blockquote key={q.name} className={s.q}>
              <p className="quote">«{q.text}»</p>
              <footer className="quote-by">{q.name}, отзыв на Яндекс Картах, {q.date}</footer>
            </blockquote>
          ))}
          {/* TODO: подтвердить у владельца — это предложение от нас, а не факт из источников */}
          <p className={s.honest}>Если на одного много, берите одну миску на двоих: так тоже делают.</p>
        </div>
      </div>
    </section>
  );
}
