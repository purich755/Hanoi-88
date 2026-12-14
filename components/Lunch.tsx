import { lunch, LUNCH_FILTERS, LUNCH_FROM, LUNCH_TO } from '@/lib/lunch';
import { RAYS, RAYS_VIEW } from '@/lib/brand-vectors';
import { asset } from '@/lib/base';
import { Logo } from './Logo';
import LunchNow from './LunchNow';
import LunchMotion from './LunchMotion';
import s from './Lunch.module.css';

const fmt = (n: number) => n.toLocaleString('ru-RU');
const img = (name: string) => asset(`/lunch/${name}.webp`);

// Бизнес-ланч в стилистике листовки кафе: чёрный лист, малиновые лучи от логотипа, малиновая линейка
// под шапкой (здесь она живая — шкала 11:00→15:00 по уфимскому времени), карточки в малиновых рамках
// с круглыми белыми ценниками. Разметка серверная, фильтры и чай переключает LunchMotion.
export default function Lunch() {
  return (
    <section className={s.sec} id="lanch" aria-labelledby="lunch-title" data-lunch data-tea="hot">
      <svg className={s.rays} viewBox={RAYS_VIEW} aria-hidden="true" data-rays>
        {RAYS.map((d, i) => <path key={i} d={d} />)}
      </svg>

      <div className={`wrap ${s.inner}`}>
        <header className={s.head}>
          <Logo className={s.logo} />
          <h2 id="lunch-title" className={s.title}>
            Бизнес-ланч
            <span className={s.time}>
              с <b className="num">{LUNCH_FROM}:00</b> до <b className="num">{LUNCH_TO}:00</b>
            </span>
          </h2>
        </header>

        <LunchNow />

        <div className={s.bar}>
          <div className={s.filters} role="group" aria-label="Показать сеты">
            {LUNCH_FILTERS.map((f, i) => (
              <button key={f.key} type="button" className={s.chip} data-filter={f.key} aria-pressed={i === 0}>
                {f.label}
              </button>
            ))}
          </div>
          <div className={s.teaSwitch} role="group" aria-label="Чай на фото">
            <span className={s.teaLabel}>Чай в сете</span>
            <button type="button" className={s.teaBtn} data-tea-btn="hot" aria-pressed="true">горячий</button>
            <button type="button" className={s.teaBtn} data-tea-btn="cold" aria-pressed="false">со льдом</button>
          </div>
        </div>

        <ul className={s.grid} data-lunch-grid>
          {lunch.map((x) => {
            const tea = x.tea !== false;
            return (
              <li
                key={x.n}
                className={s.card}
                data-card
                data-tags={x.tags.join(' ')}
                data-price={x.price}
                style={{ '--cols': x.pics.length + (tea ? 1 : 0) } as React.CSSProperties}
              >
                <p className={s.no}><span className={s.noHash}>№</span><span className="num">{x.n}</span></p>
                <div className={s.frame}>
                  <div className={s.pics}>
                    {x.pics.map((p, i) => (
                      <img
                        key={p}
                        className={i === 0 ? s.main : s.side}
                        src={img(p)}
                        alt={i === 0 ? `Сет ${x.n}: ${x.items.slice(0, -1).join(', ').toLowerCase() || x.items[0].toLowerCase()}` : ''}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                      />
                    ))}
                    {tea && (
                      <span className={s.tea} data-tea-slot>
                        <img className={s.teaHot} src={img('tea-hot')} alt="" loading="lazy" decoding="async" />
                        <img className={s.teaCold} src={img('tea-cold')} alt="" loading="lazy" decoding="async" />
                      </span>
                    )}
                  </div>
                  {x.isNew && <span className={s.new}>new</span>}
                  <span className={s.price} data-stamp>
                    <b className="num">{fmt(x.price)}</b>&nbsp;₽
                  </span>
                </div>
                <ul className={s.items}>
                  {x.items.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {x.grams && <p className={s.grams}><span className="num">{x.grams}</span> г</p>}
              </li>
            );
          })}
        </ul>

        <p className={s.fine}>
          Заказывайте по номеру сета. Цены и состав из листовки бизнес-ланча кафе. В листовке две версии фото: с горячим
          вьетнамским чаем и с холодным.
        </p>
      </div>
      <LunchMotion />
    </section>
  );
}
