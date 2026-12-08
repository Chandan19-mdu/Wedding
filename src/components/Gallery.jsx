import { useMemo, useState } from "react";
import { Expand } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import { asset, placeholderImage } from "../utils/helpers.js";
import SectionHeading from "./SectionHeading.jsx";
import Lightbox from "./Lightbox.jsx";

// Varied aspect ratios so the placeholder masonry looks natural
const PLACEHOLDER_SIZES = [
  [600, 800],
  [600, 450],
  [600, 600],
  [600, 860],
  [600, 420],
  [600, 760],
  [600, 600],
  [600, 480],
];

export default function Gallery() {
  const { t, p, n } = useLang();
  const isPlaceholder = config.gallery.photos.length === 0;
  const [index, setIndex] = useState(null);

  const items = useMemo(() => {
    if (!isPlaceholder) {
      return config.gallery.photos.map((ph, i) => ({
        src: asset(ph.src),
        alt: p(ph.alt) || `${t("gallery.title")} ${n(i + 1)}`,
        width: ph.width,
        height: ph.height,
      }));
    }
    return Array.from({ length: config.gallery.placeholderCount }).map((_, i) => {
      const [w, h] = PLACEHOLDER_SIZES[i % PLACEHOLDER_SIZES.length];
      return {
        src: placeholderImage(i, `${i + 1}`, w, h),
        alt: `${t("gallery.placeholder")} (${n(i + 1)})`,
        width: w,
        height: h,
        placeholder: true,
      };
    });
  }, [isPlaceholder, p, t, n]);

  return (
    <section id="gallery" className="section gallery fabric-cream" aria-labelledby="gallery-title">
      <div className="container">
        <SectionHeading id="gallery-title" kicker={t("gallery.kicker")} title={t("gallery.title")} tkey="gallery.title">
          {isPlaceholder && <p className="tba-note">{t("gallery.soon")}</p>}
        </SectionHeading>

        <ul className="masonry">
          {items.map((item, i) => (
            <li className="masonry-item reveal" key={i}>
              <button
                type="button"
                className="masonry-btn"
                onClick={() => setIndex(i)}
                aria-label={t("gallery.open", { n: n(i + 1) })}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = placeholderImage(i, "", 600, 600);
                  }}
                />
                {item.placeholder && <span className="masonry-caption">{t("gallery.placeholder")}</span>}
                <span className="masonry-zoom" aria-hidden="true">
                  <Expand size={18} />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {index !== null && <Lightbox items={items} index={index} setIndex={setIndex} onClose={() => setIndex(null)} />}
    </section>
  );
}
