import LayersMotion from './LayersMotion';
import { asset } from '@/lib/base';
import { quotes } from '@/lib/reviews';
import s from './Layers.module.css';

// «Что в миске»: настоящий верхний кадр фо-бо из кафе (tools/bowl-top.py), миска медленно вращается на скролле,
// «прожектор» по очереди высвечивает ингредиенты. Точки — доли стороны кадра, найдены по цвету и проверены глазами.
const SPOTS = [
  { x: 0.18, y: 0.52, r: 0.12, name: 'Бульон', note: 'прозрачный, миска на 700 г' },
  { x: 0.25, y: 0.43, r: 0.11, name: 'Лук кольцами', note: 'вместе с рисовой лапшой' },
  { x: 0.39, y: 0.42, r: 0.12, name: 'Говядина', note: 'тонкими ломтиками' },
  { x: 0.59, y: 0.75, r: 0.13, name: 'Зелёный лук', note: 'сверху, не жалея' },
];

export default function Layers() {
  return (
    <section className={s.sec} id="sloi" aria-labelledby="sloi-title">
      <div className={`wrap ${s.grid}`}>
        <div className={s.text}>
          <h2 id="sloi-title" className="h2">Что в&nbsp;миске <span className="nw">фо-бо</span></h2>
          <p className={s.lead}>
            Главная миска «Ханоя 88», снятая сверху в&nbsp;кафе. Листайте&nbsp;— покажем, что в&nbsp;ней.
          </p>
          <ol className={s.steps}>
            {SPOTS.map((p, i) => (
              <li key={p.name} className={s.step} data-step-item>
                <span className={`${s.n} num`}>0{i + 1}</span>
                <b>{p.name}</b>
                <span className={s.note}>{p.note}</span>
              </li>
            ))}
          </ol>
          <p className={s.price}>
            <span>Фо-бо</span>
            <span className="num">700&nbsp;г</span>
            <b className="num">690&nbsp;₽</b>
          </p>
          <blockquote className={s.q}>
            <p className="quote">«{quotes.rice.text}»</p>
            <footer className="quote-by">{quotes.rice.name}, отзыв на Яндекс Картах, {quotes.rice.date}</footer>
          </blockquote>
        </div>

        <div className={s.stage} data-stage aria-hidden="true">
          <div className={s.spin} data-spin>
            <img
              className={s.bowl}
              src={asset('/layers/top.webp')}
              width={1025}
              height={1025}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <div className={s.dim} />
            {/* лупа: тот же кадр крупнее, центр совпадает с точкой ингредиента */}
            <div className={s.lens} style={{ backgroundImage: `url(${asset('/layers/top.webp')})` }} />
            <div className={s.ring} data-ring />
          </div>
          <div className={s.tag} data-tag>
            {SPOTS.map((p) => (
              <span key={p.name} data-tag-item>{p.name}</span>
            ))}
          </div>
        </div>
      </div>
      <LayersMotion spots={SPOTS.map(({ x, y, r }) => ({ x, y, r }))} />
    </section>
  );
}
