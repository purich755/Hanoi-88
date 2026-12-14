import Pic from './Pic';
import AfterLoad from './AfterLoad';
import { layers } from './BowlLayers';
import BowlMotion from './BowlMotion';
import s from './ExplodedBowl.module.css';

// Exploded view: на скролле миска фо-бо разлетается на слои и собирается обратно.
// Без JS и с prefers-reduced-motion остаётся статичная «разобранная» схема с подписями:
// конечные позиции слоёв задаёт CSS, скрипт только уводит их в центр и обратно.
export default function ExplodedBowl() {
  return (
    <section className={s.sec} aria-labelledby="bowl-title" id="v-miske">
      <div className={`wrap ${s.head}`}>
        <h2 id="bowl-title" className={s.title}>Разберём фо-бо по слоям</h2>
      </div>
      <div className={s.stage} data-stage>
        <div className={s.photo} data-photo>
          <AfterLoad><Pic k="bowl-pho" sizes="(max-width: 767px) 50vw, 400px" alt="Собранная миска фо-бо, вид сверху" /></AfterLoad>
        </div>
        {layers.map((l) => (
          <div
            key={l.id}
            className={`${s.piece} ${l.side === 'l' ? s.left : s.right}`}
            style={{ '--cos': Math.round(Math.cos((l.angle * Math.PI) / 180) * 1000) / 1000, '--sin': Math.round(Math.sin((l.angle * Math.PI) / 180) * 1000) / 1000 } as React.CSSProperties}
            data-piece
            data-spin={l.spin}
            data-side={l.side}
          >
            <div className={s.art} aria-hidden="true">{l.art}</div>
            <div className={s.cap} data-cap data-italic aria-hidden="true">
              <i className={s.line} data-line />
              <span>{l.label}</span>
            </div>
          </div>
        ))}
      </div>
      <div className={`wrap ${s.foot}`}>
        <ul className={s.list} aria-label="Из чего собран фо-бо" data-italic>
          {layers.map((l) => (
            <li key={l.id} data-li>{l.label}</li>
          ))}
        </ul>
        <p className={s.price} data-price>
          Фо-бо. <span className="num">700</span> г. <span className="num">690</span> ₽
        </p>
      </div>
      <BowlMotion id="v-miske" />
    </section>
  );
}
