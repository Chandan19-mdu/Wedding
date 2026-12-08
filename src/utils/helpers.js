import { MONTHS, WEEKDAYS } from "../data/translations.js";
import config from "../data/weddingConfig.js";

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

/** True when a value is a non-empty string (after trimming). */
export const has = (v) => typeof v === "string" && v.trim().length > 0;

/** Pick the right language from a { en, bn } field, falling back to English. */
export function pick(field, lang) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return has(field[lang]) ? field[lang] : has(field.en) ? field.en : "";
}

/** True when a { en, bn } field has text in any language. */
export const hasField = (field) => has(pick(field, "en")) || has(pick(field, "bn"));

/** Replace {name} tokens in a string. */
export function fill(str, vars = {}) {
  return String(str ?? "").replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
}

/** Convert Latin digits to Bengali digits when the language is Bengali. */
export function num(value, lang) {
  const s = String(value);
  return lang === "bn" ? s.replace(/[0-9]/g, (d) => BN_DIGITS[d]) : s;
}

/** Couple short names in the given language — used for {groom}/{bride} templates. */
export function names(lang) {
  return {
    groom: pick(config.couple.groom.shortName, lang),
    bride: pick(config.couple.bride.shortName, lang),
  };
}

function parseISODate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m, d, weekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay() };
}

/** "Monday, 22 February 2027" / "সোমবার, ২২ ফেব্রুয়ারি ২০২৭" — computed without timezone drift. */
export function formatDate(iso, lang, { weekday = false, year = true } = {}) {
  const { y, m, d, weekday: wd } = parseISODate(iso);
  let s = `${num(d, lang)} ${MONTHS[lang][m - 1]}${year ? " " + num(y, lang) : ""}`;
  if (weekday) s = `${WEEKDAYS[lang][wd]}, ${s}`;
  return s;
}

export function dateParts(iso, lang) {
  const { y, m, d, weekday } = parseISODate(iso);
  return { day: num(d, lang), month: MONTHS[lang][m - 1], year: num(y, lang), weekday: WEEKDAYS[lang][weekday] };
}

/** "22 – 25 February 2027" */
export function formatDateRange(startIso, endIso, lang) {
  const a = parseISODate(startIso);
  const b = parseISODate(endIso);
  if (a.y === b.y && a.m === b.m) {
    return `${num(a.d, lang)} – ${num(b.d, lang)} ${MONTHS[lang][a.m - 1]} ${num(a.y, lang)}`;
  }
  return `${formatDate(startIso, lang)} – ${formatDate(endIso, lang)}`;
}

/** Google Maps search link — no API key needed. Returns "" when the query is empty. */
export function mapsUrl(query) {
  if (!has(query)) return "";
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.trim())}`;
}

/** Digits-only international phone number (e.g. "919876543210"), or "" if invalid. */
export function phoneDigits(phone) {
  if (!has(phone)) return "";
  const trimmed = phone.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (trimmed.startsWith("00")) digits = digits.slice(2);
  else if (!trimmed.startsWith("+")) {
    digits = digits.replace(/^0+/, "");
    if (digits.length === 10) digits = (config.defaultCountryCode || "91") + digits;
  }
  return digits.length >= 8 && digits.length <= 15 ? digits : "";
}

/** "+91 98765 43210" for Indian numbers, "+<digits>" otherwise. */
export function formatPhone(phone) {
  const d = phoneDigits(phone);
  if (!d) return "";
  if (d.startsWith("91") && d.length === 12) return `+91 ${d.slice(2, 7)} ${d.slice(7)}`;
  return `+${d}`;
}

export function whatsappUrl(phone, message) {
  const d = phoneDigits(phone);
  if (!d) return "";
  return `https://wa.me/${d}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** Resolve a path inside /public so it works under the GitHub Pages sub-path. */
export function asset(path) {
  if (!has(path)) return "";
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Decorative SVG placeholder image as a data URI (used until real photos are added). */
export function placeholderImage(index, label, w = 600, h = 800) {
  const palettes = [
    ["#8F1825", "#5A1020"],
    ["#5A1020", "#39251D"],
    ["#C6A15B", "#8F1825"],
    ["#8F1825", "#C6A15B"],
  ];
  const [a, b] = palettes[index % palettes.length];
  const cx = w / 2;
  const cy = h / 2 - 20;
  const r = Math.min(w, h) * 0.18;
  let petals = "";
  for (let i = 0; i < 12; i++) {
    petals += `<ellipse cx="${cx}" cy="${cy - r}" rx="${r * 0.22}" ry="${r * 0.55}" transform="rotate(${i * 30} ${cx} ${cy})" fill="none" stroke="#F5EBD7" stroke-opacity=".55" stroke-width="2"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><rect x="18" y="18" width="${w - 36}" height="${h - 36}" fill="none" stroke="#C6A15B" stroke-width="2" stroke-dasharray="2 8" stroke-linecap="round"/>${petals}<circle cx="${cx}" cy="${cy}" r="${r * 0.32}" fill="#C6A15B" fill-opacity=".8"/><circle cx="${cx}" cy="${cy}" r="${r * 1.35}" fill="none" stroke="#C6A15B" stroke-opacity=".7" stroke-width="1.5"/><text x="${cx}" y="${cy + r * 2.1}" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(w / 20)}" fill="#FFF8E9" fill-opacity=".9">${label}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
