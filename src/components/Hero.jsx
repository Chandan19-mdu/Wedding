import { CalendarDays, MapPin, Heart } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { formatDateRange } from "../utils/helpers.js";
import { Alpana, Divider, MarigoldGarland, ShankhaPola, Lotus, GoldParticles } from "./Ornaments.jsx";
import SmartImage from "./SmartImage.jsx";

export default function Hero() {
  const { t, p, lang } = useLang();
  const { groom, bride } = config.couple;
  const { wedding, welcome, families } = config;
  const hasFamilies = p(groom.parents) || p(bride.parents) || p(families.groomFamily) || p(families.brideFamily);

  const photoFallback = (
    <div className="photo-placeholder">
      <ShankhaPola size={130} />
      <Lotus size={70} />
      <p>{t("hero.photoSoon")}</p>
    </div>
  );

  return (
    <section id="home" className="hero fabric-ivory" aria-labelledby="hero-title">
      <MarigoldGarland count={13} className="hero-garland" />
      <Alpana size={560} className="hero-alpana hero-alpana--left" />
      <Alpana size={420} className="hero-alpana hero-alpana--right" />
      <GoldParticles count={12} />

      <div className="container hero-grid">
        <div className="hero-text reveal">
          <p className="hero-bengali" lang="bn">
            {welcome.bengaliHeading}
          </p>
          <p className="hero-subtitle" lang={lang}>
            {p(welcome.subtitle)}
          </p>
          <Divider />
          <h1 id="hero-title" className="hero-title">
            {p(welcome.heading)}
          </h1>

          <div className="hero-couple">
            <div className="hero-person">
              <span className="script-name">{p(groom.name)}</span>
              {p(groom.parents) && <span className="hero-parents">{p(groom.parents)}</span>}
            </div>
            <span className="hero-weds" aria-hidden="true">
              <Heart size={18} fill="currentColor" />
            </span>
            <div className="hero-person">
              <span className="script-name">{p(bride.name)}</span>
              {p(bride.parents) && <span className="hero-parents">{p(bride.parents)}</span>}
            </div>
          </div>

          <p className="hero-message">{p(welcome.message)}</p>

          {hasFamilies && (p(families.groomFamily) || p(families.brideFamily)) && (
            <p className="hero-families">
              {[p(families.groomFamily), p(families.brideFamily)].filter(Boolean).join(" · ")}
            </p>
          )}

          <ul className="hero-chips">
            <li>
              <CalendarDays size={18} aria-hidden="true" />
              {formatDateRange(wedding.startDate, wedding.endDate, lang)}
            </li>
            <li>
              <MapPin size={18} aria-hidden="true" />
              {p(wedding.locationShort)}
            </li>
          </ul>

          <div className="hero-actions">
            <a href="#celebrations" className="btn btn-primary">
              {t("hero.viewEvents")}
            </a>
            <a href="#invite" className="btn btn-outline">
              {t("hero.invite")}
            </a>
          </div>
        </div>

        <div className="hero-photo reveal reveal-delay">
          <div className="arch-frame">
            <div className="arch-inner">
              <SmartImage
                src={config.couple.photo}
                alt={`${p(groom.name)} & ${p(bride.name)}`}
                className="arch-img"
                eager
                fallback={photoFallback}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
