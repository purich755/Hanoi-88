import { banquet, banquetSix } from '@/lib/banquet';
import { asset } from '@/lib/base';
import { Logo } from './Logo';
import BanquetCalc from './BanquetCalc';
import BanquetMotion from './BanquetMotion';
import s from './Banquet.module.css';

const fmt = (n: number) => n.toLocaleString('ru-RU');
const pages = (() => {
  const list = banquet.filter((d) => !d.side);
  const out: (typeof list)[] = [];
  for (let i = 0; i < list.length; i += 2) out.push(list.slice(i, i + 2));
  return out;
})();

// Банкет в стилистике банкетной книги кафе: графит, тёмный натюрморт на обложке, золотой логотип,
// тонкие заглавные, цветные блюда поверх чёрно-белого зала и светло-серые плашки цен до края листа.
// На десктопе страницы книги листаются вбок (pin + горизонтальная лента), на телефоне идут столбиком.
export default function Banquet() {
  return (
    <section className={s.sec} id="banket" aria-labelledby="banquet-title" data-banquet>
      <div className={s.cover}>
        <picture className={s.coverPic}>
          <source media="(max-width: 767px)" srcSet={asset('/banket/cover-720.webp')} />
          <img src={asset('/banket/cover.webp')} width={1317} height={878} alt="" loading="lazy" decoding="async" />
        </picture>
        <div className={`wrap ${s.coverIn}`}>
          <Logo className={s.logo} />
          <h2 id="banquet-title" className={s.title} data-bq-title>Банкетное меню</h2>
          <p className={s.lead}>
            Большие блюда на компанию: осетрина, мраморная говядина, шашлык из роллов. VIP-зал и банкеты до 150 человек.
          </p>
        </div>
      </div>

      <div className={s.book} data-bq-book>
        <div className={s.room} aria-hidden="true">
          <img src={asset('/banket/room.webp')} width={874} height={1559} alt="" loading="lazy" decoding="async" />
        </div>
        <div className={s.track} data-bq-track>
          {pages.map((pair, pi) => (
            <div className={s.page} key={pi} data-bq-page>
              {pair.map((d, di) => (
                <article className={`${s.dish} ${di ? s.right : s.left}`} key={d.id} data-bq-dish>
                  <img
                    className={s.dishImg}
                    src={asset(`/banket/${d.img}.webp`)}
                    srcSet={`${asset(`/banket/${d.img}-480.webp`)} 480w, ${asset(`/banket/${d.img}.webp`)} ${Math.min(900, d.w)}w`}
                    sizes="(max-width: 767px) 92vw, 48vw"
                    width={d.w}
                    height={d.h}
                    alt={d.desc ? `${d.name}: ${d.desc[0].toLowerCase() + d.desc.slice(1)}` : d.name}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    data-bq-img
                  />
                  <div className={s.text}>
                    <h3 className={s.name}>{d.name}</h3>
                    {(d.desc || d.amount) && (
                      <p className={s.desc}>
                        {d.desc}
                        {d.desc && d.amount && <br />}
                        {d.amount && <span className="num">{d.amount}</span>}
                      </p>
                    )}
                  </div>
                  <p className={s.bar} data-bq-bar><span className="num">{fmt(d.price)}</span> руб.</p>
                </article>
              ))}
            </div>
          ))}
        </div>
        <p className={s.count} aria-hidden="true"><span data-bq-count>01</span> / {String(pages.length).padStart(2, '0')}</p>
      </div>

      <div className={`wrap ${s.six}`}>
        <figure className={s.sixPhoto}>
          <picture>
            <source media="(max-width: 767px)" srcSet={asset('/banket/table-480.webp')} />
            <img src={asset('/banket/table.webp')} width={873} height={655} alt="Банкетный стол: котелок с бульоном на плитке, вокруг тарелки с говядиной, рыбой, креветками, тофу и зеленью" loading="lazy" decoding="async" />
          </picture>
        </figure>
        <div className={s.sixText}>
          <p className={s.kicker}>Готовый стол</p>
          <h3 className={s.sixTitle}>Банкет на {banquetSix.guests} человек</h3>
          <p className={s.sixNote}>В центре стола котелок с бульоном на плитке, вокруг всё, что в него опускают.</p>
          <ul className={s.sixList}>
            {banquetSix.items.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className={`${s.bar} ${s.sixBar}`}><span className="num">{fmt(banquetSix.price)}</span> руб.</p>
          <p className={s.per}>около <span className="num">{fmt(Math.round(banquetSix.price / banquetSix.guests / 10) * 10)}</span> ₽ на гостя</p>
        </div>
      </div>

      <BanquetCalc />
      <BanquetMotion />
    </section>
  );
}
