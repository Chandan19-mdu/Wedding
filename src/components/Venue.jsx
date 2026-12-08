import { MapPin, ExternalLink } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { formatDate, formatDateRange, mapsUrl } from "../utils/helpers.js";
import SectionHeading from "./SectionHeading.jsx";
import { VenueInfo, DirectionsButton, hasVenue } from "./EventTimeline.jsx";
import { Alpana, Mandap, Marigold } from "./Ornaments.jsx";

export default function Venue() {
  const { t, p, lang } = useLang();
  const townUrl = mapsUrl(config.wedding.mapsQuery);
  // Only events that have their own hall/address configured get a separate card
  const specific = config.events.filter((ev) => hasVenue(ev.venue));

  return (
    <section id="venue" className="section venue fabric-cream" aria-labelledby="venue-title">
      <div className="container container--narrow">
        <SectionHeading id="venue-title" kicker={t("venue.kicker")} title={t("venue.title")} tkey="venue.title" />

        <div className="venue-town reveal">
          <Alpana size={300} className="venue-town-alpana" color="rgba(198,161,91,.4)" accent="rgba(255,248,233,.12)" />
          <Alpana size={240} className="venue-town-alpana venue-town-alpana--left" color="rgba(198,161,91,.3)" accent="rgba(255,248,233,.1)" />
          <Mandap size={110} />
          <p className="kicker kicker--light">{t("venue.town")}</p>
          <h3>
            <MapPin size={24} aria-hidden="true" />
            {p(config.wedding.locationShort)}
          </h3>
          <p className="venue-town-dates">{formatDateRange(config.wedding.startDate, config.wedding.endDate, lang)}</p>
          <p className="venue-town-note">{t("venue.townNote")}</p>
          {townUrl && (
            <a className="btn btn-gold btn-lg" href={townUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={18} aria-hidden="true" />
              {t("venue.openMap")}
            </a>
          )}
          <div className="venue-town-flowers" aria-hidden="true">
            <Marigold size={22} tone="yellow" />
            <Marigold size={26} />
            <Marigold size={22} tone="yellow" />
          </div>
        </div>

        {specific.length > 0 && (
          <ul className="venue-grid">
            {specific.map((ev) => (
              <li className="venue-card reveal" key={ev.id}>
                <p className="venue-date">{formatDate(ev.date, lang, { weekday: true })}</p>
                <h3>{p(ev.title)}</h3>
                <div className="venue-loc">
                  <MapPin size={18} aria-hidden="true" />
                  <VenueInfo venue={ev.venue} />
                </div>
                <DirectionsButton venue={ev.venue} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
