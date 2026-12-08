# Chandan & Isheetaa — Royal Bengali Wedding Invitation

A bilingual (English / বাংলা) digital wedding invitation website built with React and Vite. It is hosted free on GitHub Pages.

**Wedding:** 22–25 February 2027 · Tarakeshwar, Hooghly, West Bengal

| Date | Celebration |
|---|---|
| 22 Feb 2027 | Gaye Holud / Haldi & Wedding Ceremony |
| 23 Feb 2027 | Bidai Ceremony |
| 24 Feb 2027 | Vat / Kapor Ceremony |
| 25 Feb 2027 | Wedding Reception |

## Features

- Envelope-style animated opening, with a skip button and reduced-motion support
- Welcome section, couple introduction and an "Our Story" timeline
- Live countdown to the wedding in India Standard Time. It shows a celebration message on the day and a thank-you message afterwards.
- Four-day event timeline with times, venues and Google Maps directions
- Photo gallery with a lightbox: arrow keys, swipe on mobile, and photos load only as you scroll
- A decorative "Your Presence is Requested" invitation message in English and Bengali
- WhatsApp and call buttons for each contact
- Printable A4 invitation card in both languages ("Download Wedding Invitation PDF")
- Optional background music with play/pause, mute and volume. It only starts after the guest clicks.
- Sticky navigation, mobile menu, back-to-top button and keyboard-accessible controls

---

## ✏️ Updating wedding details (no coding needed)

**Everything is in one file: [`src/data/weddingConfig.js`](src/data/weddingConfig.js).**

- Only change the text between quotes.
- `en: "..."` is English and `bn: "..."` is Bengali.
- Leave a value as `""` if you don't know it yet. The site then shows "To be announced" or hides that item. It never makes up details.

| What | Where in `weddingConfig.js` |
|---|---|
| Names, parents' names | `couple.groom`, `couple.bride` |
| Family names, card hosts | `families` |
| Welcome text | `welcome` |
| Event times | `events[...].ceremonies[...].time` |
| A specific hall for one event (optional — leave empty to show only Tarakeshwar) | `events[...].venue.name` / `.address` |
| Google Maps directions | `events[...].venue.mapsQuery`: the text to search on Google Maps, e.g. `"Venue Name, Tarakeshwar, Hooghly"` |
| Countdown start time | `wedding.countdownTarget`, e.g. `"2027-02-22T19:30:00+05:30"` |
| Our Story | `story`. Set `isSample: false` once the real text is in. |
| Phone numbers | `contacts[...].phone`, e.g. `"+91 98765 43210"`. A missing number hides that contact. |
| "Your Presence is Requested" message | `invitation` (heading, paragraphs, optional signature) |
| Music | `music.src` (see below) |
| Default language | `language.default` (`"en"` or `"bn"`) |

Buttons, headings and other interface text are in `src/data/translations/en.js` and `src/data/translations/bn.js`.

### Photos

1. Resize photos to about **1600 px** on the long side, as JPG or WebP, ideally under 400 KB each.
2. Put them in `public/images/`, for example `public/images/couple.jpg` or `public/images/gallery/1.jpg`.
3. Add them to the config:
   ```js
   couple: { ..., photo: "images/couple.jpg" }
   gallery: {
     photos: [
       { src: "images/gallery/1.jpg", alt: { en: "At the engagement", bn: "আশীর্বাদের দিনে" }, width: 1200, height: 1600 },
     ],
   }
   ```
   `width` and `height` are the photo's pixel size. They stop the layout from jumping while photos load.

The gallery shows decorative placeholders while `photos` is empty. A photo that fails to load is swapped for a placeholder, so the page never breaks.

### Music

Put an MP3 in `public/audio/` (for example `shehnai.mp3`, ideally under 3 MB) and set `music.src: "audio/shehnai.mp3"`.

**Only use music you have the right to use:** your own recording, or a royalty-free / Creative Commons track that allows website use. Put the credit in `music.credit` if the licence requires it. The player stays hidden until `src` is set, and also hides itself if the file can't load.

### Invitation PDF

The **Download Wedding Invitation PDF** button opens the browser's print window with an A4 card in both languages. Choose **Save as PDF** as the destination. This uses the same web fonts as the site (Tiro Bangla / Noto Serif Bengali), so Bengali letters join correctly. Many PDF libraries get this wrong. The card is filled in automatically from `weddingConfig.js`.

> Tip for phones: Android Chrome → Print → Save as PDF. iPhone Safari → Share → Print → pinch-out on the preview → Share → Save to Files.

---

## 💻 Running it on your computer

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install        # once
npm run dev        # start a local preview at http://localhost:5173
npm run build      # build the production site into dist/
npm run preview    # preview the built site
```

## 🚀 Publishing free on GitHub Pages

1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Create a **new public repository**, for example `wedding`. Free GitHub Pages hosting needs a public repository.
3. Push this folder to it:
   ```bash
   git add .
   git commit -m "Wedding invitation website"
   git branch -M main
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/YOUR-REPOSITORY-NAME.git
   git push -u origin main
   ```
4. On GitHub, open the repository → **Settings → Pages**. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. You can follow progress in the **Actions** tab, and you can re-run it from there with **Run workflow**.
6. Your site will be live at:
   **`https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/`**

The workflow sets the correct base path from the repository name automatically, so renaming the repository needs no code changes. No custom domain, paid hosting, database or API key is required.

**Updating later:** edit `src/data/weddingConfig.js` (you can do this directly on github.com with the ✏️ button), commit, and the site redeploys in about a minute.

---

## Project structure

```
src/
  components/      Navbar, InvitationCover, Hero, Countdown, EventTimeline, OurStory,
                   Gallery, Lightbox, Invitation, Venue, Contact, MusicPlayer, Footer,
                   LanguageSwitcher, InvitationDownload, PrintableInvitation,
                   Ornaments (SVG alpana, lotus, shankha-pola, marigold, mandap…)
  context/         LanguageContext (English / Bengali switching)
  data/            weddingConfig.js  ← edit this
                   translations/en.js, translations/bn.js
  hooks/           active-section + scroll-reveal helpers
  styles/          global.css, animations.css, print.css
  utils/helpers.js dates, Bengali numerals, phone/WhatsApp/Maps links
public/
  images/          your photos
  audio/           your music
.github/workflows/deploy.yml
```

## Privacy & performance

- No trackers or analytics. Search engines are asked not to index the site (`noindex`).
- Note that a public GitHub repository and website can be seen by anyone with the link. Only add phone numbers and photos you are comfortable sharing that way.
- Images load lazily as guests scroll. Fonts come from Google Fonts with `display=swap`. The JavaScript bundle is about 70 KB gzipped.
- Respects the device's "reduce motion" setting, and all controls work with a keyboard.
