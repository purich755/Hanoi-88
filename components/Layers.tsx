import LayersMotion from './LayersMotion';
import { asset } from '@/lib/base';
import { quotes } from '@/lib/reviews';
import s from './Layers.module.css';

// Exploded view из настоящего кадра: верхний снимок миски из галереи Карт разрезан на слои
// (tools/bowl-layers.py): миска с бульоном, лапша и лук, говядина, зелёный лук. На скролле стопка
// поворачивается в изометрию и разъезжается по высоте, слои подписываются, потом миска собирается.
const LAYERS = [
  { src: '/layers/l0-bowl.webp', name: 'Бульон', note: 'вся миска — 700 г' },
  { src: '/layers/l1-noodles.webp', name: 'Рисовая лапша и лук', note: 'лук кольцами' },
  { src: '/layers/l2-beef.webp', name: 'Говядина', note: 'тонкими ломтиками' },
  { src: '/layers/l3-greens.webp', name: 'Зелёный лук', note: 'сверху, не жалея' },
];

export default function Layers() {
  return (
    <section className={s.sec} id="sloi" aria-labelledby="sloi-title">
      <div className={`wrap ${s.grid}`}>
        <div className={s.text}>
          <h2 id="sloi-title" className="h2">Разберём фо-бо по&nbsp;слоям</h2>
          <p className={s.lead}>
            Главная миска «Ханоя 88»: говядина, рисовая лапша, лук и&nbsp;бульон. Это не&nbsp;рисунок, а&nbsp;кадр из&nbsp;кафе,
            разрезанный на&nbsp;слои.
          </p>
          <ol className="sr-only">
            {[...LAYERS].reverse().map((l) => (
              <li key={l.name}>{l.name}, {l.note}</li>
            ))}
          </ol>
          <blockquote className={s.q}>
            <p className="quote">«{quotes.rice.text}»</p>
            <footer className="quote-by">{quotes.rice.name}, отзыв на Яндекс Картах, {quotes.rice.date}</footer>
          </blockquote>
          <p className={s.price} data-price>
            <span>Фо-бо</span>
            <span className="num">700&nbsp;г</span>
            <b className="num">690&nbsp;₽</b>
          </p>
        </div>

        <div className={s.stage} data-stage aria-hidden="true">
          <div className={s.stack} data-stack>
            <div className={s.spin} data-spin>
            {LAYERS.map((l, i) => (
              <img
                key={l.src}
                className={s.pl}
                data-pl
                src={asset(l.src)}
                width={820}
                height={820}
                alt=""
                loading="lazy"
                decoding="async"
                style={{ zIndex: i }}
              />
            ))}
            </div>
          </div>
          <div className={s.labels}>
            {LAYERS.map((l) => (
              <div key={l.name} className={s.lab} data-lab>
                <i className={s.line} data-line />
                <b>{l.name}</b>
                <span>{l.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <LayersMotion />
    </section>
  );
}
