import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { asset, has } from "../utils/helpers.js";

/**
 * Optional background music. Hidden when no audio is configured or the file can't load.
 * Never autoplays: the parent calls ref.play() from inside a click handler.
 */
const MusicPlayer = forwardRef(function MusicPlayer({ visible }, ref) {
  const { t, p } = useLang();
  const audioRef = useRef(null);
  const [available, setAvailable] = useState(has(config.music.src));
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(config.music.defaultVolume ?? 0.5);

  useImperativeHandle(ref, () => ({
    play: () => {
      const a = audioRef.current;
      if (!a || !available) return;
      a.play().catch(() => setPlaying(false));
    },
  }));

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  // Pause when the tab is hidden (saves battery, polite on mobile)
  useEffect(() => {
    const onVis = () => document.hidden && audioRef.current?.pause();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (!available) return null;

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => setPlaying(false));
    else a.pause();
  };

  const stateLabel = muted ? t("music.muted") : playing ? t("music.playing") : t("music.paused");

  return (
    <div className={`music-player ${visible ? "is-visible" : ""}`} role="group" aria-label={t("music.label")}>
      <audio
        ref={audioRef}
        src={asset(config.music.src)}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setAvailable(false)}
      />
      <button type="button" className="music-btn music-btn--main" onClick={toggle} aria-label={playing ? t("music.pause") : t("music.play")} aria-pressed={playing}>
        {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
      </button>

      <div className="music-info">
        <span className={`eq ${playing && !muted ? "is-playing" : ""}`} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="music-text">
          <span className="music-title">
            <Music size={12} aria-hidden="true" /> {p(config.music.title)}
          </span>
          <span className="music-state" aria-live="polite">
            {stateLabel}
          </span>
        </span>
      </div>

      <button type="button" className="music-btn" onClick={() => setMuted((m) => !m)} aria-label={muted ? t("music.unmute") : t("music.mute")} aria-pressed={muted}>
        {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
      </button>
      <label className="music-volume">
        <span className="sr-only">{t("music.volume")}</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={muted ? 0 : volume}
          onChange={(e) => {
            const v = Number(e.target.value);
            setVolume(v);
            setMuted(v === 0);
          }}
        />
      </label>
    </div>
  );
});

export default MusicPlayer;
