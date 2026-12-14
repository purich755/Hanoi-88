import OpenStatus from './OpenStatus';
import HeroGL from './HeroGL';
import { IconChat, IconPhone, IconRoute } from './Icons';
import { LogoMark } from './Logo';
import { facts } from '@/lib/facts';
import { asset } from '@/lib/base';
import s from './Hero.module.css';

const LETTERS = ['Х', 'а', 'н', 'о', 'й'];

// Первый экран: огромное «Ханой» на лаке, перед ним объёмная миска фо-бо из фото кафе (WebGL по карте
// глубины), над ней пар. Интро — чистый CSS, чтобы первый кадр не ждал скриптов; WebGL, наклон за
// курсором и скролл-сцена подключаются в HeroGL после загрузки.
export default function Hero() {
  return (
    <section className={s.hero} id="hero" aria-labelledby="hero-title">
      <div className={s.card} data-hero-card>
        <header className={s.top} data-hero-top>
          <a href="#top" className={s.brand} aria-label="Ханой 88, наверх">
            <LogoMark className={s.mark} />
            <span className={s.brandText}>Кафе вьетнамской кухни</span>
          </a>
          <a className={s.pill} href={facts.phoneHref}>
            <IconPhone />
            <span className="num">{facts.phone}</span>
          </a>
        </header>

        <h1 id="hero-title" className={s.title} aria-label="Ханой 88">
          <span className={s.word} aria-hidden="true">
            {LETTERS.map((c, i) => (
              <span key={i} className={s.ch} data-ch>
                <span className={s.chIn} style={{ '--i': i } as React.CSSProperties}>{c}</span>
              </span>
            ))}
          </span>
        </h1>
        <div className={s.stamp} data-stamp aria-hidden="true">
          <span className={s.stampIn}>88</span>
        </div>

        <div className={s.stage} aria-hidden="true">
          <div className={s.layer} data-hero-scroll>
            <div className={`${s.layer} ${s.intro}`}>
              <div className={s.shadow} data-hero-shadow />
              <div className={s.layer} data-hero-tilt>
                <img
                  className={s.fallback}
                  src={asset('/hero/bowl.webp')}
                  width={964}
                  height={914}
                  alt=""
                  fetchPriority="high"
                  decoding="async"
                  data-hero-fallback
                />
                <canvas className={s.gl} data-hero-gl />
              </div>
            </div>
          </div>
        </div>

        <div className={s.ui} data-hero-ui>
          <div className={s.info}>
            <p className={s.lead}>Фо-бо на 700&nbsp;граммов в&nbsp;центре Уфы. Вьетнамская кухня, бабл ти и&nbsp;кофе.</p>
            <p className={s.hours}>
              {facts.hoursText}
              <OpenStatus className={s.status} />
            </p>
            <div className={s.btns}>
              <a className="btn btn--rice" href={facts.phoneHref}>
                <IconPhone /> Позвонить
              </a>
              <a className="btn btn--rice-line" href={facts.whatsapp} target="_blank" rel="noopener">
                <IconChat /> Написать в WhatsApp
              </a>
            </div>
          </div>
          <div className={s.where}>
            <b>{facts.street}</b>
            <a href={facts.yandexRoute} target="_blank" rel="noopener">
              <IconRoute /> Как добраться
            </a>
          </div>
        </div>
        <div className={s.dim} data-hero-dim aria-hidden="true" />
      </div>
      <HeroGL />
    </section>
  );
}
