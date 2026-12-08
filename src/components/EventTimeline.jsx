import { Clock, MapPin, Navigation } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { dateParts, mapsUrl, hasField } from "../utils/helpers.js";
import SectionHeading from "./SectionHeading.jsx";
import { EVENT_ART, MarigoldGarland } from "./Ornaments.jsx";

/** True when an event has its own venue set in the config (otherwise the town is used). */
export const hasVenue = (venue) => hasField(venue.name) || hasField(venue.address);

export function VenueInfo({ venue }) {
  const { p } = useLang();
  if (!hasVenue(venue)) return null;
  return (
    <address className="venue-address">
      {p(venue.name) && <strong>{p(venue.name)}</strong>}
      {p(venue.address) && <span>{p(venue.address)}</span>}
    </address>
  );
}

export function DirectionsButton({ venue, className = "" }) {
  const { t } = useLang();
  const url = mapsUrl(venue.mapsQuery);
  if (!url) return null;
  return (
    <a className={`btn btn-outline ${className}`} href={url} target="_blank" rel="noopener noreferrer">
      <Navigation size={16} aria-hidden="true" />
      {t("events.directions")}
    </a>
  );
}

export default function EventTimeline() {
  const { t, p, n, lang } = useLang();

  return (
    <section id="celebrations" className="section events fabric-cream" aria-labelledby="events-title">
      <MarigoldGarland count={11} className="section-garland" />
      <div className="container">
        <SectionHeading id="events-title" kicker={t("events.kicker")} title={t("events.title")} tkey="events.title" />

        <ol className="timeline">
          {config.events.map((ev, i) => {
            const d = dateParts(ev.date, lang);
            const Art = EVENT_ART[ev.motif] || EVENT_ART.mandap;
            return (
              <li className={`timeline-item reveal ${i % 2 ? "is-right" : "is-left"}`} key={ev.id}>
                <div className="timeline-dot" aria-hidden="true">
                  <span>{n(i + 1)}</span>
                </div>
                <article className="event-card" aria-labelledby={`ev-${ev.id}`}>
                  <div className="event-date">
                    <span className="event-day-label">
                      {t("events.day")} {n(i + 1)}
                    </span>
                    <span className="event-day">{d.day}</span>
                    <span className="event-month">
                      {d.month} {d.year}
                    </span>
                    <span className="event-weekday">{d.weekday}</span>
                  </div>

                  <div className="event-body">
                    <Art size={92} className="event-art-img" />
                    <h3 id={`ev-${ev.id}`}>{p(ev.title)}</h3>
                    <p className="event-desc">{p(ev.description)}</p>

                    <dl className="event-details">
                      {ev.ceremonies.map((c, ci) => (
                        <div className="event-row" key={ci}>
                          <dt>
                            <Clock size={16} aria-hidden="true" />
                            <span>{ev.ceremonies.length > 1 ? p(c.name) : t("events.time")}</span>
                          </dt>
                          <dd>{p(c.time) || <span className="tba">{t("events.tba")}</span>}</dd>
                        </div>
                      ))}
                      {hasVenue(ev.venue) && (
                        <div className="event-row">
                          <dt>
                            <MapPin size={16} aria-hidden="true" />
                            <span>{t("events.venue")}</span>
                          </dt>
                          <dd>
                            <VenueInfo venue={ev.venue} />
                          </dd>
                        </div>
                      )}
                    </dl>

                    <DirectionsButton venue={ev.venue} />
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
