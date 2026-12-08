import { useEffect, useState } from "react";
import { ChevronUp, Heart } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { formatDateRange } from "../utils/helpers.js";
import { Lotus, MarigoldGarland } from "./Ornaments.jsx";
import { NAV_ITEMS } from "./Navbar.jsx";

export function BackToTop() {
  const { t } = useLang();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a href="#home" className={`back-to-top ${show ? "is-visible" : ""}`} aria-label={t("footer.top")} tabIndex={show ? 0 : -1}>
      <ChevronUp size={22} aria-hidden="true" />
    </a>
  );
}

export default function Footer() {
  const { t, p, lang } = useLang();
  const { groom, bride } = config.couple;
  return (
    <footer className="footer">
      <MarigoldGarland count={15} className="footer-garland" />
      <div className="container footer-inner">
        <Lotus size={64} />
        <p className="footer-blessing">{t("footer.blessing")}</p>
        <p className="footer-names script-name">
          {p(groom.shortName)} <Heart size={18} fill="currentColor" aria-hidden="true" /> {p(bride.shortName)}
        </p>
        <p className="footer-date">
          {formatDateRange(config.wedding.startDate, config.wedding.endDate, lang)} · {p(config.wedding.locationShort)}
        </p>
        <nav aria-label={t("nav.main")}>
          <ul className="footer-links">
            {NAV_ITEMS.map((i) => (
              <li key={i.id}>
                <a href={`#${i.id}`}>{t(i.key)}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer-made">{t("footer.made")}</p>
        {config.music.credit && <p className="footer-credit">♪ {config.music.credit}</p>}
      </div>
    </footer>
  );
}
