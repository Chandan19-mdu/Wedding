import { useEffect, useState } from "react";
import { PartyPopper } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { formatDate } from "../utils/helpers.js";
import { Alpana, Lotus } from "./Ornaments.jsx";

const TARGET = new Date(config.wedding.countdownTarget).getTime();

/** Today's date in the wedding timezone, as "YYYY-MM-DD". */
function todayInWeddingTz(now) {
  try {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: config.wedding.timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
  } catch {
    // Fallback: IST is a fixed UTC+05:30 with no daylight saving
    return new Date(now.getTime() + 330 * 60000).toISOString().slice(0, 10);
  }
}

function compute(nowMs) {
  const diff = TARGET - nowMs;
  if (diff > 0) {
    const s = Math.floor(diff / 1000);
    return {
      phase: "before",
      days: Math.floor(s / 86400),
      hours: Math.floor((s % 86400) / 3600),
      minutes: Math.floor((s % 3600) / 60),
      seconds: s % 60,
    };
  }
  const today = todayInWeddingTz(new Date(nowMs));
  if (today <= config.wedding.startDate) return { phase: "today" };
  if (today <= config.wedding.endDate) return { phase: "ongoing" };
  return { phase: "after" };
}

export default function Countdown() {
  const { t, n, lang } = useLang();
  const [state, setState] = useState(() => compute(Date.now()));

  useEffect(() => {
    if (state.phase === "after") return undefined;
    const id = setInterval(() => setState(compute(Date.now())), 1000);
    return () => clearInterval(id);
  }, [state.phase]);

  const units = [
    ["days", state.days],
    ["hours", state.hours],
    ["minutes", state.minutes],
    ["seconds", state.seconds],
  ];

  const message = { today: t("countdown.today"), ongoing: t("countdown.ongoing"), after: t("countdown.afterTemplate") }[
    state.phase
  ];

  return (
    <section id="countdown" className="countdown fabric-red" aria-labelledby="countdown-title">
      <Alpana size={640} className="countdown-alpana" color="rgba(198,161,91,.22)" accent="rgba(255,248,233,.08)" />
      <div className="container countdown-inner reveal">
        <p className="kicker kicker--light">{t("countdown.kicker")}</p>
        <h2 id="countdown-title" className="countdown-title">
          {t("countdown.title")}
        </h2>
        <p className="countdown-date">{formatDate(config.wedding.startDate, lang, { weekday: true })}</p>

        {state.phase === "before" ? (
          <div className="countdown-grid" role="timer" aria-live="off">
            {units.map(([key, value]) => (
              <div className="countdown-unit" key={key}>
                <span className="countdown-value">{n(String(value).padStart(2, "0"))}</span>
                <span className="countdown-label">{t(`countdown.${key}`)}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="countdown-done" role="status">
            <Lotus size={90} />
            <p>
              <PartyPopper size={22} aria-hidden="true" /> {message}
            </p>
          </div>
        )}
        <p className="countdown-tz">{t("countdown.timezoneNote")}</p>
      </div>
    </section>
  );
}
