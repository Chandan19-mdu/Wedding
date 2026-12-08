import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import config from "./src/data/weddingConfig.js";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Fills the page title / link-preview text in index.html from weddingConfig.js at build time
 *  (WhatsApp & social previews can't run JavaScript, so this must be in the static HTML). */
function weddingMeta() {
  const groom = config.couple.groom;
  const bride = config.couple.bride;
  const [, sm, sd] = config.wedding.startDate.split("-").map(Number);
  const [ey, em, ed] = config.wedding.endDate.split("-").map(Number);
  const dates =
    sm === em ? `${sd}–${ed} ${MONTHS[em - 1]} ${ey}` : `${sd} ${MONTHS[sm - 1]} – ${ed} ${MONTHS[em - 1]} ${ey}`;
  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const values = {
    SHORT_NAMES: `${groom.shortName.en} & ${bride.shortName.en}`,
    FULL_NAMES: `${groom.name.en} & ${bride.name.en}`,
    DATES: dates,
    PLACE: config.wedding.locationShort.en,
  };
  return {
    name: "wedding-meta",
    transformIndexHtml(html) {
      return html.replace(/%WEDDING_(\w+)%/g, (m, key) => (key in values ? esc(values[key]) : m));
    },
  };
}

// GitHub Pages serves the site from https://USERNAME.github.io/REPOSITORY-NAME/
// The deploy workflow sets BASE_PATH to "/REPOSITORY-NAME/" automatically.
// Locally (and on other hosts) a relative base "./" is used, which also works in
// sub-folders because the site is a single page with no client-side routes.
export default defineConfig({
  plugins: [react(), weddingMeta()],
  base: process.env.BASE_PATH || "./",
  build: {
    outDir: "dist",
    assetsInlineLimit: 4096,
  },
});
