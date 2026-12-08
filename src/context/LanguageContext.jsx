import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import translations from "../data/translations.js";
import config from "../data/weddingConfig.js";
import { pick, fill, num, names } from "../utils/helpers.js";

const STORAGE_KEY = "wedding-lang";
const LanguageContext = createContext(null);

function initialLang() {
  const available = config.language.available;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && available.includes(saved)) return saved;
  } catch {
    /* storage unavailable — fall through */
  }
  return available.includes(config.language.default) ? config.language.default : "en";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
    document.documentElement.dataset.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === "en" ? "bn" : "en")), []);

  const value = useMemo(() => {
    const dict = translations[lang] || translations.en;
    /** t("nav.home") — interface text with {groom}/{bride} filled in */
    const t = (key, vars) => {
      const val = key.split(".").reduce((o, k) => (o ? o[k] : undefined), dict);
      const fallback = key.split(".").reduce((o, k) => (o ? o[k] : undefined), translations.en);
      return fill(val ?? fallback ?? key, { ...names(lang), ...vars });
    };
    /** p(config.field) — pick a config { en, bn } value with {groom}/{bride} filled in */
    const p = (field, vars) => fill(pick(field, lang), { ...names(lang), ...vars });
    const n = (value) => num(value, lang);
    return { lang, setLang, toggle, t, p, n };
  }, [lang, toggle]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}
