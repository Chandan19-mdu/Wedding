import { useEffect, useRef, useState } from "react";
import { MailOpen } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { formatDateRange, prefersReducedMotion } from "../utils/helpers.js";
import { Alpana, Lotus, FrameCorners, GoldParticles, Marigold } from "./Ornaments.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

/**
 * Full-screen envelope-style cover.
 * onOpen() is called inside the click handler (a real user gesture) so music may start.
 * onDone() is called when the cover has finished animating away.
 */
export default function InvitationCover({ onOpen, onDone }) {
  const { t, p, lang } = useLang();
  const [stage, setStage] = useState("closed"); // closed → opening → gone
  const buttonRef = useRef(null);
  const timer = useRef();
  const { groom, bride } = config.couple;
  const { wedding } = config;

  useEffect(() => {
    document.body.classList.add("cover-open");
    buttonRef.current?.focus({ preventScroll: true });
    return () => {
      document.body.classList.remove("cover-open");
      clearTimeout(timer.current);
    };
  }, []);

  const finish = () => {
    setStage("gone");
    onDone();
  };

  const open = (skip = false) => {
    if (stage !== "closed") return;
    onOpen();
    if (skip || prefersReducedMotion()) {
      finish();
      return;
    }
    setStage("opening");
    timer.current = setTimeout(finish, 2300);
  };

  if (stage === "gone") return null;

  return (
    <div
      className={`cover cover--${stage}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cover-title"
      aria-describedby="cover-desc"
    >
      <div className="cover-panel cover-panel--left" aria-hidden="true">
        <Alpana size={520} className="cover-panel-alpana" color="rgba(198,161,91,.35)" accent="rgba(255,248,233,.12)" />
      </div>
      <div className="cover-panel cover-panel--right" aria-hidden="true">
        <Alpana size={520} className="cover-panel-alpana" color="rgba(198,161,91,.35)" accent="rgba(255,248,233,.12)" />
      </div>
      <GoldParticles count={22} />

      <div className="cover-topbar">
        <LanguageSwitcher compact />
        <button type="button" className="cover-skip" onClick={() => open(true)}>
          {t("cover.skip")}
        </button>
      </div>

      <div className="cover-stage">
        <div className="envelope">
          <div className="envelope-flap" aria-hidden="true">
            <div className="wax-seal">
              <span lang="bn">শুভ</span>
            </div>
          </div>

          <div className="envelope-card parchment">
            <FrameCorners />
            <div className="alpana-border" aria-hidden="true" />
            <Alpana size={300} className="envelope-watermark" />

            <div className="envelope-content">
              {p(wedding.invocation) && (
                <p className="invocation" lang={lang}>
                  ॥ {p(wedding.invocation)} ॥
                </p>
              )}
              <Lotus size={72} className="float-gentle" />
              <h1 id="cover-title" className="cover-title" lang="bn">
                {t("cover.shubhoBibaho")}
              </h1>

              <div className="cover-names">
                <span className="script-name">{p(groom.name)}</span>
                <span className="cover-amp">&amp;</span>
                <span className="script-name">{p(bride.name)}</span>
              </div>

              <div id="cover-desc" className="cover-meta">
                <p className="cover-date">{formatDateRange(wedding.startDate, wedding.endDate, lang)}</p>
                <p className="cover-place">{p(wedding.locationShort)}</p>
              </div>

              <button ref={buttonRef} type="button" className="btn btn-gold btn-lg cover-open-btn" onClick={() => open(false)}>
                <MailOpen size={20} aria-hidden="true" />
                {t("cover.open")}
              </button>
            </div>

            <div className="cover-marigolds" aria-hidden="true">
              <Marigold size={26} />
              <Marigold size={20} tone="yellow" />
              <Marigold size={26} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
