import { createPortal } from "react-dom";
import config from "../data/weddingConfig.js";
import translations from "../data/translations.js";
import { pick, fill, formatDate, formatDateRange, formatPhone, phoneDigits, hasField, num } from "../utils/helpers.js";
import { Alpana, Lotus, FrameCorners, ShankhaPola } from "./Ornaments.jsx";

/**
 * A4 portrait bilingual invitation card. Hidden on screen; shown only when printing
 * (see styles/print.css). Uses the same web fonts as the site, so Bengali text is
 * shaped correctly by the browser when saved as PDF.
 */
const en = (f) => pick(f, "en");
const bn = (f) => pick(f, "bn");
const vars = (l) => ({ groom: pick(config.couple.groom.shortName, l), bride: pick(config.couple.bride.shortName, l) });

function Venue({ venue }) {
  if (!hasField(venue.name) && !hasField(venue.address)) return null;
  return (
    <>
      {en(venue.name) && <strong>{en(venue.name)}</strong>} {en(venue.address)}
    </>
  );
}

function Time({ c }) {
  const tEn = en(c.time);
  const tBn = bn(c.time);
  if (!tEn && !tBn) return <span className="pi-tba">{translations.en.common.tba}</span>;
  return <>{tEn || tBn}</>;
}

export default function PrintableInvitation() {
  const { groom, bride } = config.couple;
  const { wedding, families, welcome } = config;
  const contacts = config.contacts.filter((c) => phoneDigits(c.phone));

  return createPortal(
    <div className="print-root" aria-hidden="true">
      <div className="pi-page">
        <div className="pi-border">
          <FrameCorners />
          <Alpana size={420} className="pi-watermark" />

          <header className="pi-head">
            {bn(wedding.invocation) && <p className="pi-invocation" lang="bn">॥ {bn(wedding.invocation)} ॥</p>}
            <Lotus size={60} />
            <h1 className="pi-shubho" lang="bn">শুভ বিবাহ</h1>
            <p className="pi-sub" lang="bn">{bn(welcome.subtitle)}</p>
          </header>

          <section className="pi-names">
            {en(families.hosts) && <p className="pi-hosts">{en(families.hosts)}</p>}
            <p className="pi-line">{fill(en(welcome.message), vars("en"))}</p>
            <div className="pi-couple">
              <div>
                <p className="pi-script">{en(groom.name)}</p>
                <p className="pi-bn" lang="bn">{bn(groom.name)}</p>
                {en(groom.parents) && <p className="pi-parents">{en(groom.parents)}</p>}
              </div>
              <ShankhaPola size={70} />
              <div>
                <p className="pi-script">{en(bride.name)}</p>
                <p className="pi-bn" lang="bn">{bn(bride.name)}</p>
                {en(bride.parents) && <p className="pi-parents">{en(bride.parents)}</p>}
              </div>
            </div>
            <p className="pi-line" lang="bn">{fill(bn(welcome.message), vars("bn"))}</p>
            <p className="pi-dates">
              {formatDateRange(wedding.startDate, wedding.endDate, "en")} ·{" "}
              <span lang="bn">{formatDateRange(wedding.startDate, wedding.endDate, "bn")}</span>
            </p>
            <p className="pi-place">
              {en(wedding.location)} · <span lang="bn">{bn(wedding.location)}</span>
            </p>
          </section>

          <section className="pi-programme">
            <h2>
              Programme · <span lang="bn">অনুষ্ঠানসূচি</span>
            </h2>
            <table>
              <tbody>
                {config.events.map((ev) => (
                  <tr key={ev.id}>
                    <td className="pi-date">
                      <strong>{formatDate(ev.date, "en", { year: false })}</strong>
                      <span lang="bn">{formatDate(ev.date, "bn", { year: false })}</span>
                    </td>
                    <td className="pi-event">
                      <strong>{en(ev.title)}</strong>
                      <span lang="bn">{bn(ev.title)}</span>
                    </td>
                    <td className="pi-detail">
                      {ev.ceremonies.map((c, i) => (
                        <span key={i} className="pi-time">
                          {ev.ceremonies.length > 1 && `${en(c.name)}: `}
                          <Time c={c} />
                        </span>
                      ))}
                      {(hasField(ev.venue.name) || hasField(ev.venue.address)) && (
                        <span className="pi-venue">
                          <Venue venue={ev.venue} />
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {contacts.length > 0 && (
            <section className="pi-contacts">
              <h2>
                Contacts · <span lang="bn">যোগাযোগ</span>
              </h2>
              <p>
                {contacts.map((c, i) => (
                  <span key={c.id}>
                    {i > 0 && "  ·  "}
                    {en(c.name) || en(c.role)}: {formatPhone(c.phone)}
                  </span>
                ))}
              </p>
            </section>
          )}

          <footer className="pi-foot">
            <p lang="bn">আপনার উপস্থিতি ও আশীর্বাদ আমাদের একান্ত কাম্য</p>
            <p>Your presence and blessings are our greatest joy</p>
            {(en(families.groomFamily) || en(families.brideFamily)) && (
              <p className="pi-families">{[en(families.groomFamily), en(families.brideFamily)].filter(Boolean).join("  ·  ")}</p>
            )}
            <p className="pi-year">{num(wedding.year, "bn")}</p>
          </footer>
        </div>
      </div>
    </div>,
    document.body
  );
}
