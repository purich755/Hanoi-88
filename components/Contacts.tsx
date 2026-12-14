import Pic from './Pic';
import { IconBowl, IconChat, IconPhone, IconPlane, IconRoute } from './Icons';
import { facts, amenities } from '@/lib/facts';
import { asset } from '@/lib/base';
import { Logo } from './Logo';
import s from './Contacts.module.css';

export default function Contacts() {
  return (
    <section className={s.sec} id="doroga" aria-labelledby="road-title">
      <div className={`wrap ${s.grid}`}>
        <div className={s.info}>
          <h2 id="road-title" className="h2">Карла Маркса, 30. <br />Ждём к&nbsp;обеду</h2>
          <dl className={s.dl}>
            <div>
              <dt>Адрес</dt>
              <dd>{facts.address}<small>{facts.stop}</small></dd>
            </div>
            <div>
              <dt>Часы</dt>
              {/* TODO: подтвердить у владельца время открытия (11:00 или 10:00) и бизнес-ланч:
                  11:00–14:00 взято с фото печатного меню в галерее Карт, дата снимка неизвестна. */}
              <dd>каждый день 11:00–23:00<small>бизнес-ланч с 11:00 до 14:00</small></dd>
            </div>
            <div>
              <dt>Телефон</dt>
              <dd><a href={facts.phoneHref} className="num">{facts.phone}</a></dd>
            </div>
          </dl>
          <div className={s.actions}>
            <a className="btn" href={facts.phoneHref}><IconPhone /> Позвонить</a>
            <a className="btn btn--line" href={facts.whatsapp} target="_blank" rel="noopener"><IconChat /> Написать в WhatsApp</a>
            <a className="btn btn--line" href={facts.telegram} target="_blank" rel="noopener"><IconPlane /> Telegram</a>
          </div>
          <p className={s.amen}>{amenities.join(', ')}.</p>
          <p className={s.note}>Парковка у входа бывает занята в обед.</p>
        </div>

        <div className={s.side}>
          <a className={s.map} href={facts.yandexRoute} target="_blank" rel="noopener">
            <span className="sr-only">Маршрут до Карла Маркса, 30 в Яндекс Картах</span>
            <picture>
              <source media="(min-width: 768px)" srcSet={asset('/map/map-1200.webp')} />
              <img src={asset('/map/map-900.webp')} width={1200} height={1000} alt="Карта квартала у улицы Карла Маркса" loading="lazy" decoding="async" />
            </picture>
            <span className={s.pin} aria-hidden="true"><IconBowl /></span>
            <span className={s.route} aria-hidden="true"><IconRoute /> Маршрут</span>
            <span className={s.osm} aria-hidden="true">© участники OpenStreetMap</span>
          </a>
          <figure className={s.facade}>
            <div className={s.facadePic}><Pic k="facade" sizes="(max-width: 767px) 100vw, 44vw" /></div>
            <figcaption>Чёрная вывеска и жёлтые круги на окнах: так нас не пройти мимо.</figcaption>
          </figure>
        </div>
      </div>
      <footer className={`wrap ${s.foot}`}>
        <Logo className={s.big} title="Ханой 88" />
        <span>Ханой 88, кафе вьетнамской кухни в Уфе. С ноября 2024.</span>
        <span>Основное меню и цены по Яндекс Картам, бизнес-ланч и банкет по печатным меню кафе.</span>
      </footer>
    </section>
  );
}
