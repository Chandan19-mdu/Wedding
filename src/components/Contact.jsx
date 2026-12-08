import { MessageCircle, Phone, UserRound } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { formatPhone, phoneDigits, whatsappUrl } from "../utils/helpers.js";
import SectionHeading from "./SectionHeading.jsx";
import { Lotus } from "./Ornaments.jsx";

export default function Contact() {
  const { t, p, n } = useLang();
  const withPhone = config.contacts.filter((c) => phoneDigits(c.phone));

  return (
    <section id="contact" className="section contact fabric-ivory" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading id="contact-title" kicker={t("contact.kicker")} title={t("contact.title")} tkey="contact.title" />

        {withPhone.length === 0 ? (
          <div className="contact-empty reveal">
            <Lotus size={80} />
            <p>{t("contact.none")}</p>
          </div>
        ) : (
          <ul className="contact-grid">
            {withPhone.map((c) => {
              const name = p(c.name);
              const display = formatPhone(c.phone);
              return (
                <li className="contact-card reveal" key={c.id}>
                  <span className="contact-avatar" aria-hidden="true">
                    <UserRound size={28} />
                  </span>
                  <p className="kicker">{p(c.role)}</p>
                  {name && <h3>{name}</h3>}
                  <p className="contact-phone">
                    <a href={`tel:+${phoneDigits(c.phone)}`}>{n(display)}</a>
                  </p>
                  <div className="contact-actions">
                    <a
                      className="btn btn-whatsapp"
                      href={whatsappUrl(c.phone, t("contact.waMessage"))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t("contact.whatsapp")} – ${name || p(c.role)}`}
                    >
                      <MessageCircle size={18} aria-hidden="true" />
                      {t("contact.whatsapp")}
                    </a>
                    <a className="btn btn-outline" href={`tel:+${phoneDigits(c.phone)}`} aria-label={`${t("contact.call")} – ${name || p(c.role)}`}>
                      <Phone size={18} aria-hidden="true" />
                      {t("contact.call")}
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
