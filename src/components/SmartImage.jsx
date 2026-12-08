import { useState } from "react";
import { asset, has } from "../utils/helpers.js";

/**
 * Lazy-loaded image that swaps to `fallback` (a React node) if the src is empty
 * or fails to load — so a missing photo never breaks the page.
 */
export default function SmartImage({ src, alt, fallback = null, className = "", eager = false, ...rest }) {
  const [failed, setFailed] = useState(false);
  if (!has(src) || failed) return fallback;
  return (
    <img
      src={asset(src)}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
