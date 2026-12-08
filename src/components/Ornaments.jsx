/* Hand-drawn SVG motifs inspired by Bengali wedding art.
 * All decorative — hidden from screen readers. Colours come from CSS via currentColor
 * or the design-system custom properties. */

const deco = { "aria-hidden": true, focusable: "false" };

/** Radial alpana (rangoli-like floor art) built from rotated petals and dots. */
export function Alpana({ size = 240, petals = 16, className = "", color = "var(--gold)", accent = "var(--vermilion)" }) {
  const c = 100;
  const rings = [];
  for (let i = 0; i < petals; i++) {
    const a = (360 / petals) * i;
    rings.push(
      <g key={i} transform={`rotate(${a} ${c} ${c})`}>
        <path d={`M${c} ${c - 30} C ${c + 9} ${c - 48}, ${c + 9} ${c - 62}, ${c} ${c - 76} C ${c - 9} ${c - 62}, ${c - 9} ${c - 48}, ${c} ${c - 30}Z`} fill="none" stroke={color} strokeWidth="1.4" />
        <path d={`M${c} ${c - 40} C ${c + 4} ${c - 50}, ${c + 4} ${c - 58}, ${c} ${c - 66} C ${c - 4} ${c - 58}, ${c - 4} ${c - 50}, ${c} ${c - 40}Z`} fill={accent} opacity=".55" />
        <circle cx={c} cy={c - 86} r="2.4" fill={color} />
        <circle cx={c} cy={c - 94} r="1.3" fill={accent} />
      </g>
    );
  }
  const inner = [];
  for (let i = 0; i < 8; i++) {
    inner.push(
      <ellipse key={i} cx={c} cy={c - 16} rx="5" ry="12" fill="none" stroke={accent} strokeWidth="1.3" transform={`rotate(${i * 45} ${c} ${c})`} />
    );
  }
  return (
    <svg {...deco} className={`ornament alpana ${className}`} width={size} height={size} viewBox="0 0 200 200">
      <circle cx={c} cy={c} r="98" fill="none" stroke={color} strokeWidth=".8" strokeDasharray="1 5" strokeLinecap="round" />
      <circle cx={c} cy={c} r="80" fill="none" stroke={color} strokeWidth=".6" opacity=".6" />
      {rings}
      <circle cx={c} cy={c} r="30" fill="none" stroke={color} strokeWidth="1.2" />
      {inner}
      <circle cx={c} cy={c} r="6" fill={color} />
    </svg>
  );
}

/** Lotus (padma) — a symbol of purity and new beginnings. */
export function Lotus({ size = 80, className = "" }) {
  return (
    <svg {...deco} className={`ornament lotus ${className}`} width={size} height={size * 0.7} viewBox="0 0 120 84">
      <g fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M60 8 C70 24 72 44 60 66 C48 44 50 24 60 8Z" fill="var(--vermilion)" fillOpacity=".85" />
        <path d="M60 66 C54 46 40 30 24 24 C26 44 38 60 60 66Z" fill="var(--maroon)" fillOpacity=".75" />
        <path d="M60 66 C66 46 80 30 96 24 C94 44 82 60 60 66Z" fill="var(--maroon)" fillOpacity=".75" />
        <path d="M60 66 C46 58 24 52 6 56 C18 68 40 72 60 66Z" fill="var(--vermilion)" fillOpacity=".55" />
        <path d="M60 66 C74 58 96 52 114 56 C102 68 80 72 60 66Z" fill="var(--vermilion)" fillOpacity=".55" />
        <path d="M30 76 Q60 70 90 76" />
        <path d="M42 82 Q60 78 78 82" />
      </g>
    </svg>
  );
}

/** Marigold (genda phool) flower head. */
export function Marigold({ size = 40, className = "", tone = "orange" }) {
  const fill = tone === "yellow" ? "#E9B52F" : "#E27A1F";
  const deep = tone === "yellow" ? "#C98F12" : "#B8551A";
  const petals = [];
  for (let ring = 0; ring < 3; ring++) {
    const count = 14 - ring * 3;
    const r = 17 - ring * 5;
    for (let i = 0; i < count; i++) {
      const a = (360 / count) * i + ring * 11;
      petals.push(
        <ellipse key={`${ring}-${i}`} cx="20" cy={20 - r} rx="3.6" ry="5" fill={ring % 2 ? deep : fill} transform={`rotate(${a} 20 20)`} />
      );
    }
  }
  return (
    <svg {...deco} className={`ornament marigold ${className}`} width={size} height={size} viewBox="0 0 40 40">
      {petals}
      <circle cx="20" cy="20" r="3.5" fill={deep} />
    </svg>
  );
}

/** Hanging marigold garland (toran) used on section tops. */
export function MarigoldGarland({ count = 9, className = "" }) {
  return (
    <div className={`garland ${className}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span className="garland-strand" key={i} style={{ "--i": i, "--len": `${28 + ((i * 37) % 3) * 14}px` }}>
          <Marigold size={22} tone={i % 2 ? "yellow" : "orange"} />
          <Marigold size={18} tone={i % 2 ? "orange" : "yellow"} />
        </span>
      ))}
    </div>
  );
}

/** Shankha (white conch-shell bangle) and Pola (red coral bangle) pair. */
export function ShankhaPola({ size = 90, className = "" }) {
  return (
    <svg {...deco} className={`ornament shankha-pola ${className}`} width={size} height={size * 0.7} viewBox="0 0 140 98">
      <g transform="translate(48 49)">
        <circle r="38" fill="none" stroke="#FBF5EA" strokeWidth="11" />
        <circle r="38" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="3 4" />
        <circle r="43.5" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
        <circle r="32.5" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
      </g>
      <g transform="translate(92 49)">
        <circle r="38" fill="none" stroke="var(--vermilion)" strokeWidth="11" />
        <circle r="43.5" fill="none" stroke="var(--gold)" strokeWidth="1.6" />
        <circle r="32.5" fill="none" stroke="var(--gold)" strokeWidth="1.6" />
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx="0" cy="-38" r="1.6" fill="var(--gold)" transform={`rotate(${i * 22.5})`} />
        ))}
      </g>
    </svg>
  );
}

/** Ornamental divider: line — lotus — line. */
export function Divider({ className = "" }) {
  return (
    <div className={`divider ${className}`} aria-hidden="true">
      <span className="divider-line" />
      <svg width="64" height="24" viewBox="0 0 64 24" {...deco}>
        <path d="M32 2 C37 9 37 15 32 22 C27 15 27 9 32 2Z" fill="var(--vermilion)" stroke="var(--gold)" strokeWidth="1" />
        <path d="M32 22 C24 18 16 15 8 16 C14 22 24 24 32 22Z M32 22 C40 18 48 15 56 16 C50 22 40 24 32 22Z" fill="none" stroke="var(--gold)" strokeWidth="1.2" />
        <circle cx="3" cy="16" r="1.8" fill="var(--gold)" />
        <circle cx="61" cy="16" r="1.8" fill="var(--gold)" />
      </svg>
      <span className="divider-line" />
    </div>
  );
}

/** Corner flourish for card frames (rotate via CSS for each corner). */
export function Corner({ className = "" }) {
  return (
    <svg {...deco} className={`corner ${className}`} viewBox="0 0 100 100">
      <g fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M4 96 V30 Q4 4 30 4 H96" />
        <path d="M12 96 V34 Q12 12 34 12 H96" strokeWidth="0.8" />
        <path d="M20 40 Q20 20 40 20" />
        <path d="M30 30 C40 22 52 26 50 36 C48 44 38 42 40 36" />
      </g>
      <circle cx="30" cy="30" r="5" fill="var(--vermilion)" stroke="var(--gold)" strokeWidth="1.2" />
      <circle cx="96" cy="4" r="2.5" fill="var(--gold)" />
      <circle cx="4" cy="96" r="2.5" fill="var(--gold)" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={58 + i * 12} cy="20" r="1.6" fill="var(--gold)" />
      ))}
      {[0, 1, 2].map((i) => (
        <circle key={`v${i}`} cx="20" cy={58 + i * 12} r="1.6" fill="var(--gold)" />
      ))}
    </svg>
  );
}

/** Four corners positioned around a relative container. */
export function FrameCorners() {
  return (
    <>
      <Corner className="corner-tl" />
      <Corner className="corner-tr" />
      <Corner className="corner-bl" />
      <Corner className="corner-br" />
    </>
  );
}

/** Prajapati (butterfly) — the emblem of Prajapati, god of marriage, on Bengali wedding cards. */
export function Butterfly({ size = 56, className = "", flip = false }) {
  return (
    <svg
      {...deco}
      className={`ornament butterfly ${className}`}
      width={size}
      height={size * 0.8}
      viewBox="0 0 100 80"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <g stroke="var(--gold)" strokeWidth="1.4" strokeLinejoin="round">
        {/* upper wings */}
        <path d="M50 38 C40 10 14 2 6 14 C0 26 18 40 50 40Z" fill="var(--vermilion)" />
        <path d="M50 38 C60 10 86 2 94 14 C100 26 82 40 50 40Z" fill="var(--vermilion)" />
        {/* lower wings */}
        <path d="M50 42 C34 44 16 54 20 66 C24 76 42 66 50 44Z" fill="var(--maroon)" />
        <path d="M50 42 C66 44 84 54 80 66 C76 76 58 66 50 44Z" fill="var(--maroon)" />
      </g>
      {/* wing patterns */}
      <g fill="var(--gold-light)">
        <circle cx="24" cy="18" r="4.5" />
        <circle cx="76" cy="18" r="4.5" />
        <circle cx="36" cy="30" r="2.5" />
        <circle cx="64" cy="30" r="2.5" />
        <circle cx="30" cy="60" r="3" />
        <circle cx="70" cy="60" r="3" />
      </g>
      <g fill="none" stroke="var(--gold-light)" strokeWidth="1" opacity=".8">
        <path d="M12 16 Q28 28 46 38 M88 16 Q72 28 54 38" />
        <path d="M24 64 Q36 54 48 44 M76 64 Q64 54 52 44" />
      </g>
      <ellipse cx="50" cy="42" rx="3.2" ry="17" fill="var(--brown)" stroke="var(--gold)" strokeWidth="1" />
      <path d="M49 26 Q44 14 38 10 M51 26 Q56 14 62 10" fill="none" stroke="var(--brown)" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="38" cy="10" r="1.8" fill="var(--gold)" />
      <circle cx="62" cy="10" r="1.8" fill="var(--gold)" />
    </svg>
  );
}

/** Kalka (paisley) — classic motif of Bengali textiles and wedding cards. */
export function Paisley({ size = 60, className = "", style }) {
  return (
    <svg {...deco} className={`ornament paisley ${className}`} width={size} height={size * 1.25} viewBox="0 0 80 100" style={style}>
      <path
        d="M44 96 C14 92 4 64 14 42 C24 20 50 12 58 2 C64 18 74 30 74 52 C74 78 62 96 44 96Z"
        fill="var(--vermilion)"
        stroke="var(--gold)"
        strokeWidth="2"
      />
      <path d="M44 86 C22 82 16 62 24 46 C32 30 50 24 56 16 C60 28 66 38 66 54 C66 74 58 86 44 86Z" fill="none" stroke="var(--gold-light)" strokeWidth="1.3" strokeDasharray="2 3" />
      <path d="M44 74 C32 72 28 60 32 52 C36 44 46 40 50 34 C54 44 58 50 58 58 C58 68 52 74 44 74Z" fill="var(--maroon)" stroke="var(--gold)" strokeWidth="1.2" />
      <circle cx="45" cy="60" r="5" fill="var(--gold)" />
      <circle cx="45" cy="60" r="2" fill="var(--vermilion)" />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={20 + i * 2} cy={44 - i * 6} r="1.4" fill="var(--gold-light)" />
      ))}
    </svg>
  );
}

/* ---------------- Event illustrations ---------------- */

/** Wedding mandap / chhadnatola with marigold strings. */
export function Mandap({ size = 120, className = "" }) {
  return (
    <svg {...deco} className={`ornament event-art ${className}`} width={size} height={size} viewBox="0 0 120 120">
      <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinejoin="round">
        <path d="M14 40 Q60 6 106 40" fill="var(--vermilion)" fillOpacity=".9" />
        <path d="M10 40 H110" strokeWidth="3" />
        <path d="M60 10 V4" />
        <circle cx="60" cy="4" r="2.5" fill="var(--gold)" />
        <path d="M20 40 V104 M100 40 V104 M36 40 V104 M84 40 V104" strokeWidth="2.5" />
        <path d="M8 104 H112 M14 112 H106" strokeWidth="2.5" />
        <path d="M36 52 Q60 66 84 52" strokeDasharray="1 5" strokeWidth="4" stroke="#E27A1F" strokeLinecap="round" />
        <path d="M20 46 Q28 56 36 46 M84 46 Q92 56 100 46" strokeDasharray="1 4" strokeWidth="3.5" stroke="#E9B52F" strokeLinecap="round" />
        <path d="M60 78 c-4 -10 -10 -10 -10 -4 c0 6 10 12 10 14 c0 -2 10 -8 10 -14 c0 -6 -6 -6 -10 4Z" fill="var(--vermilion)" />
        <path d="M44 104 L52 96 H68 L76 104" />
      </g>
    </svg>
  );
}

/** Palki (palanquin) — the bride's traditional farewell carriage. */
export function Palki({ size = 120, className = "" }) {
  return (
    <svg {...deco} className={`ornament event-art ${className}`} width={size} height={size} viewBox="0 0 120 120">
      <g fill="none" stroke="var(--gold)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M4 52 H116" strokeWidth="4" />
        <path d="M30 52 Q60 22 90 52" fill="var(--vermilion)" fillOpacity=".9" />
        <circle cx="60" cy="28" r="3" fill="var(--gold)" />
        <rect x="30" y="52" width="60" height="40" rx="3" fill="var(--maroon)" fillOpacity=".85" />
        <path d="M48 92 V64 Q60 54 72 64 V92" fill="var(--cream)" fillOpacity=".25" />
        <path d="M30 60 H90 M30 86 H90" strokeDasharray="2 4" />
        <path d="M34 92 V100 M86 92 V100" strokeWidth="3" />
        <path d="M24 106 H96" />
        <circle cx="38" cy="72" r="3" fill="var(--gold)" />
        <circle cx="82" cy="72" r="3" fill="var(--gold)" />
      </g>
    </svg>
  );
}

/** Kansa thala with a mound of rice and a folded saree — the Bhaat-Kapor offering. */
export function Thala({ size = 120, className = "" }) {
  return (
    <svg {...deco} className={`ornament event-art ${className}`} width={size} height={size} viewBox="0 0 120 120">
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 66 Q60 54 106 66 Q60 78 14 66Z" fill="var(--maroon)" fillOpacity=".85" stroke="none" />
        <path d="M20 50 L78 34 L100 46 L42 64Z" fill="var(--vermilion)" stroke="var(--gold)" strokeWidth="1.6" />
        <path d="M26 52 L82 37 M34 56 L90 41" stroke="var(--gold)" strokeWidth="1.2" strokeDasharray="2 3" />
        <path d="M36 72 Q36 44 60 42 Q84 44 84 72Z" fill="#FBF5EA" stroke="var(--gold)" strokeWidth="1.5" />
        {[...Array(9)].map((_, i) => (
          <ellipse key={i} cx={44 + (i % 5) * 8} cy={58 + Math.floor(i / 5) * 6} rx="1.6" ry=".8" fill="var(--gold)" opacity=".7" />
        ))}
        <ellipse cx="60" cy="76" rx="50" ry="12" fill="none" stroke="var(--gold)" strokeWidth="3" />
        <ellipse cx="60" cy="76" rx="42" ry="8" fill="none" stroke="var(--gold)" strokeWidth="1" />
        <path d="M30 90 Q60 100 90 90" fill="none" stroke="var(--gold)" strokeWidth="2" />
      </g>
    </svg>
  );
}

/** Pair of brass diyas (pradip) — light and celebration for the reception. */
export function Diya({ size = 120, className = "" }) {
  const lamp = (x) => (
    <g transform={`translate(${x} 0)`}>
      <path d="M0 -22 C6 -14 6 -6 0 0 C-6 -6 -6 -14 0 -22Z" fill="#F2B33D" className="flame" />
      <path d="M0 -14 C3 -10 3 -6 0 -3 C-3 -6 -3 -10 0 -14Z" fill="#FFF3C4" />
      <path d="M-22 4 Q0 26 22 4 Q14 0 0 2 Q-14 0 -22 4Z" fill="var(--gold)" stroke="var(--maroon)" strokeWidth="1.2" />
      <path d="M-8 18 H8 L12 26 H-12Z" fill="var(--gold)" stroke="var(--maroon)" strokeWidth="1.2" />
    </g>
  );
  return (
    <svg {...deco} className={`ornament event-art ${className}`} width={size} height={size} viewBox="0 0 120 120">
      <g transform="translate(0 70)">
        {lamp(34)}
        {lamp(86)}
      </g>
      <path d="M60 18 C66 26 66 34 60 42 C54 34 54 26 60 18Z" fill="var(--vermilion)" stroke="var(--gold)" strokeWidth="1.4" />
      <path d="M60 42 C52 38 42 36 34 38 M60 42 C68 38 78 36 86 38" fill="none" stroke="var(--gold)" strokeWidth="1.4" />
      <path d="M14 108 H106" stroke="var(--gold)" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
    </svg>
  );
}

export const EVENT_ART = { mandap: Mandap, palki: Palki, thala: Thala, diya: Diya };

/** Subtle floating gold particles (pure CSS animation; disabled for reduced motion). */
export function GoldParticles({ count = 18 }) {
  return (
    <div className="gold-particles" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 53) % 100}%`,
            animationDelay: `${(i * 0.7) % 9}s`,
            animationDuration: `${9 + (i % 5) * 2}s`,
            "--size": `${2 + (i % 3)}px`,
          }}
        />
      ))}
    </div>
  );
}
