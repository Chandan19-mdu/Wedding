import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import useActiveSection from "../hooks/useActiveSection.js";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

export const NAV_ITEMS = [
  { id: "home", key: "nav.home" },
  { id: "story", key: "nav.story" },
  { id: "celebrations", key: "nav.celebrations" },
  { id: "gallery", key: "nav.gallery" },
  { id: "venue", key: "nav.venue" },
  { id: "invite", key: "nav.invite" },
  { id: "contact", key: "nav.contact" },
];
const IDS = NAV_ITEMS.map((n) => n.id);

export default function Navbar({ ready }) {
  const { t, p } = useLang();
  const active = useActiveSection(IDS, ready);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const initials = `${p(config.couple.groom.shortName).charAt(0)} & ${p(config.couple.bride.shortName).charAt(0)}`;

  return (
    <header className={`navbar ${scrolled ? "navbar--scrolled" : ""} ${open ? "navbar--open" : ""}`}>
      <div className="navbar-inner container">
        <a href="#home" className="brand" aria-label={t("nav.home")} onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true">
            {initials}
          </span>
        </a>

        <nav aria-label={t("nav.main")}>
          <ul id="nav-menu" className={`nav-links ${open ? "is-open" : ""}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? "is-active" : ""}
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <LanguageSwitcher />
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && <div className="nav-scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
    </header>
  );
}
