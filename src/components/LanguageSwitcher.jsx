import { Languages } from "lucide-react";
import { useLang } from "../context/LanguageContext.jsx";

export default function LanguageSwitcher({ compact = false }) {
  const { t, toggle, lang } = useLang();
  return (
    <button
      type="button"
      className={`lang-switch ${compact ? "lang-switch--compact" : ""}`}
      onClick={toggle}
      aria-label={t("switchLabel")}
      title={t("switchLabel")}
    >
      <Languages size={16} aria-hidden="true" />
      <span lang={lang === "en" ? "bn" : "en"}>{t("switchTo")}</span>
    </button>
  );
}
