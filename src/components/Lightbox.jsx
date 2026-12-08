import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "../context/LanguageContext.jsx";

export default function Lightbox({ items, index, setIndex, onClose }) {
  const { t, n } = useLang();
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touch = useRef(null);
  const total = items.length;
  const go = (delta) => setIndex((i) => (i + delta + total) % total);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeRef.current?.focus();
    document.body.classList.add("no-scroll");

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab") {
        // keep focus inside the dialog
        const f = dialogRef.current.querySelectorAll("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("no-scroll");
      previouslyFocused?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Preload neighbours for smooth navigation
  useEffect(() => {
    [index + 1, index - 1].forEach((i) => {
      const img = new Image();
      img.src = items[(i + total) % total].src;
    });
  }, [index, items, total]);

  const onTouchStart = (e) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) go(dx < 0 ? 1 : -1);
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose();
    touch.current = null;
  };

  const item = items[index];

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      ref={dialogRef}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <button ref={closeRef} type="button" className="lightbox-btn lightbox-close" onClick={onClose} aria-label={t("gallery.close")}>
        <X size={26} aria-hidden="true" />
      </button>
      {total > 1 && (
        <button type="button" className="lightbox-btn lightbox-prev" onClick={() => go(-1)} aria-label={t("gallery.prev")}>
          <ChevronLeft size={30} aria-hidden="true" />
        </button>
      )}
      <figure className="lightbox-figure">
        <img key={index} src={item.src} alt={item.alt} className="lightbox-img" />
        <figcaption aria-live="polite">{t("gallery.counter", { n: n(index + 1), total: n(total) })}</figcaption>
      </figure>
      {total > 1 && (
        <button type="button" className="lightbox-btn lightbox-next" onClick={() => go(1)} aria-label={t("gallery.next")}>
          <ChevronRight size={30} aria-hidden="true" />
        </button>
      )}
    </div>,
    document.body
  );
}
