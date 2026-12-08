import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { dateParts, formatDateRange } from "../utils/helpers.js";
import {
  Alpana,
  Butterfly,
  Divider,
  GoldParticles,
  Lotus,
  Marigold,
  MarigoldGarland,
  Paisley,
  ShankhaPola,
} from "./Ornaments.jsx";

/**
 * "Your Presence is Requested" — styled like a traditional Bengali nimontron potro
 * (wedding invitation card). All text comes from weddingConfig.js.
 */
function Person({ person, labelKey, prefixKey }) {
  const { t, p } = useLang();
  const prefix = t(prefixKey);
  return (
    <div className="invite-person">
      <p className="invite-role">{t(labelKey)}</p>
      <p className="invite-name">
        {prefix && <span className="invite-prefix">{prefix} </span>}
        <span className="script-name">{p(person.name)}</span>
      </p>
      {p(person.parents) && <p className="invite-parents">{p(person.parents)}</p>}
    </div>
  );
}

export default function Invitation() {
  const { t, p, lang } = useLang();
  const { invitation, couple, wedding, families, events } = config;
  const signature =
    p(invitation.signature) || [p(families.groomFamily), p(families.brideFamily)].filter(Boolean).join(lang === "bn" ? " ও " : " & ");

  return (
    <section id="invite" className="section invite fabric-red" aria-labelledby="invite-title">
      <MarigoldGarland count={13} className="section-garland" />
      <GoldParticles count={14} />
      <Alpana size={760} className="invite-bg-alpana" color="rgba(198,161,91,.18)" accent="rgba(255,248,233,.06)" />

      <div className="container">
        <article className="invite-card reveal">
          {/* layered frame: red band with gold dots, then double gold rule */}
          <div className="invite-frame" aria-hidden="true" />
          <Paisley className="invite-paisley invite-paisley--tl" size={46} />
          <Paisley className="invite-paisley invite-paisley--tr" size={46} />
          <Paisley className="invite-paisley invite-paisley--bl" size={46} />
          <Paisley className="invite-paisley invite-paisley--br" size={46} />
          <Alpana size={460} className="invite-watermark" />

          <div className="invite-content">
            {/* Invocation flanked by the Prajapati butterflies */}
            <div className="invite-invocation">
              <Butterfly size={54} className="flutter" />
              {p(wedding.invocation) && (
                <p lang={lang}>
                  ॥ {p(wedding.invocation)} ॥
                </p>
              )}
              <Butterfly size={54} flip className="flutter flutter--delay" />
            </div>

            <Lotus size={74} />
            <p className="invite-shubho" lang="bn">
              শুভ বিবাহ
            </p>
            <h2 id="invite-title" className="invite-title">
              {p(invitation.heading)}
            </h2>
            <Divider />

            <div className="invite-message">
              {invitation.paragraphs.map((para, i) => (
                <p key={i} className="invite-text">
                  {p(para)}
                </p>
              ))}
            </div>

            {/* The couple, with parents — as on a printed Bengali card */}
            <div className="invite-couple">
              <Person person={couple.groom} labelKey="invite.groom" prefixKey="invite.groomPrefix" />
              <div className="invite-union" aria-hidden="true">
                <ShankhaPola size={84} />
                <span className="invite-union-line" />
              </div>
              <Person person={couple.bride} labelKey="invite.bride" prefixKey="invite.bridePrefix" />
            </div>

            {/* Four-day programme */}
            <div className="invite-programme">
              <p className="invite-programme-title">
                <span />
                {t("invite.programme")}
                <span />
              </p>
              <ol>
                {events.map((ev) => {
                  const d = dateParts(ev.date, lang);
                  const multi = ev.ceremonies.length > 1;
                  const when = ev.ceremonies
                    .filter((c) => p(c.time))
                    .map((c) => (multi ? `${p(c.name)} – ${p(c.time)}` : p(c.time)))
                    .join(" · ");
                  return (
                    <li key={ev.id}>
                      <span className="invite-day">
                        <strong>{d.day}</strong>
                        <small>{d.month}</small>
                      </span>
                      <span className="invite-event">
                        {p(ev.title)}
                        {when && <small className="invite-when">{when}</small>}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <p className="invite-place">
                {formatDateRange(wedding.startDate, wedding.endDate, lang)} · {p(wedding.locationShort)}
              </p>
            </div>

            {signature && (
              <div className="invite-closing">
                <p className="invite-blessings">{t("invite.blessings")}</p>
                <p className="invite-signature">{signature}</p>
              </div>
            )}

            <div className="invite-flowers" aria-hidden="true">
              <Marigold size={22} tone="yellow" />
              <Marigold size={28} />
              <Lotus size={40} />
              <Marigold size={28} />
              <Marigold size={22} tone="yellow" />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
