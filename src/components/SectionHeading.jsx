import translations from "../data/translations.js";
import { useLang } from "../context/LanguageContext.jsx";
import { Divider } from "./Ornaments.jsx";

/**
 * Section title. Pass `tkey` (the translation key of the title) and, in English mode,
 * the Bengali title is shown above it as a calligraphic ornament.
 */
export default function SectionHeading({ id, kicker, title, tkey, light = false, children }) {
  const { lang } = useLang();
  const bnTitle = tkey ? tkey.split(".").reduce((o, k) => o?.[k], translations.bn) : null;
  return (
    <div className={`section-heading reveal ${light ? "section-heading--light" : ""}`}>
      {lang === "en" && bnTitle && (
        <p className="heading-bn" lang="bn" aria-hidden="true">
          {bnTitle}
        </p>
      )}
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id}>{title}</h2>
      <Divider />
      {children && <div className="section-intro">{children}</div>}
    </div>
  );
}

/** Lal-paar saree border band — the red-and-gold edge of a traditional Bengali saree. */
export function SareeBorder({ flip = false }) {
  return <div className={`saree-border ${flip ? "saree-border--flip" : ""}`} aria-hidden="true" />;
}
