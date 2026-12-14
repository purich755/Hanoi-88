import Pic from './Pic';
import Steam from './Steam';
import OpenStatus from './OpenStatus';
import { IconChat, IconPhone, IconRoute, LanternMark } from './Icons';
import { facts } from '@/lib/facts';
import s from './Hero.module.css';

const TITLE = 'Ханой 88';

export default function Hero() {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <header className={`wrap ${s.top}`}>
        <a href="#top" className={s.brand} aria-label="Ханой 88, наверх">
          <LanternMark className={s.mark} />
          <span>Кафе вьетнамской кухни</span>
        </a>
        <a className={s.topPhone} href={facts.phoneHref}>
          <IconPhone />
          <span className="num">{facts.phone}</span>
        </a>
      </header>

      <div className={s.photo}>
        <Pic k="hero-pho" eager sizes="(max-width: 767px) 100vw, 58vw" imgClassName={s.img} />
        <Steam className={s.steam} />
        <p className={s.sticker} aria-hidden="true">
          <span className="num">700</span> граммов
        </p>
      </div>

      <div className={`wrap ${s.grid}`}>
        <div className={s.copy}>
          <h1 id="hero-title" className={s.title} aria-label={TITLE}>
            {TITLE.split('').map((ch, i) => (
              <span key={i} aria-hidden="true" style={{ animationDelay: `${120 + i * 55}ms` }} className={ch === ' ' ? s.space : undefined}>
                {ch === ' ' ? ' ' : ch}
              </span>
            ))}
          </h1>
          <p className={s.lead}>Фо на 700 граммов в центре Уфы. Карла Маркса, 30</p>
          <p className={s.hours}>
            {facts.hoursText}
            <OpenStatus className={s.status} />
          </p>
          <div className={s.actions}>
            <a className="btn" href={facts.phoneHref}>
              <IconPhone /> Позвонить
            </a>
            <a className="btn btn--line" href={facts.whatsapp} target="_blank" rel="noopener">
              <IconChat /> Написать в WhatsApp
            </a>
            <a className={`btn btn--line ${s.route}`} href="#doroga">
              <IconRoute /> Как добраться
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
