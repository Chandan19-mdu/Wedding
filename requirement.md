PROJECT: Chandan & Isheetaa – A Royal Bengali Wedding Digital Invitation

Act as a senior full-stack developer, UI/UX designer, motion designer and Bengali cultural wedding invitation specialist.

Build a complete, production-ready, premium Bengali wedding digital invitation website for the following couple.

1. Wedding information

Groom: Chandan Banerjee
Bride: Isheetaa Seal
Wedding year: 2027
Location: Tarakeshwar, Hooghly, West Bengal, India

Wedding events and dates
22 February 2027 – Gaye Holud / Haldi and Wedding Ceremony
23 February 2027 – Bidai Ceremony
24 February 2027 – Vat / Kapor Ceremony
25 February 2027 – Wedding Reception

Do not change the event names or dates without permission.

All venue names, street addresses, timings, family names, phone numbers and personal photographs must be editable through a central configuration file.

Never invent missing information.

2. Main objective

Create an elegant, immersive, responsive digital wedding invitation website that feels like a luxury Bengali wedding invitation card brought to life.

The website should provide:

A grand animated invitation opening.
Bride and groom introduction.
Four-day wedding event schedule.
Bengali and English language support.
Wedding countdown timer.
Venue and Google Maps directions.
Wedding photo gallery.
RSVP functionality.
WhatsApp contact functionality.
Downloadable wedding invitation PDF.
Background Bengali wedding music.
Beautiful mobile-first responsive layouts.

The website must work smoothly on Android, iPhone, tablets and desktop browsers.

3. Technology stack

Use:

React.js
Vite
HTML5
CSS3
JavaScript
Lucide icons where useful
Google Fonts with appropriate Bengali font fallbacks
CSS animations and lightweight JavaScript animations

Use a clean, modular component architecture.

Avoid unnecessary dependencies and paid APIs.

4. Visual design system

Create a royal Bengali wedding aesthetic.

Color palette
Deep vermilion red: #8F1825
Royal maroon: #5A1020
Antique gold: #C6A15B
Ivory: #FFF8E9
Warm cream: #F5EBD7
Dark brown: #39251D
Visual elements

Use authentic Bengali wedding-inspired decorative elements:

Traditional alpana patterns.
Shankha and pola motifs.
Lotus illustrations.
Marigold flower decorations.
Bengali wedding mandap illustrations.
Traditional ornamental borders.
Subtle gold particles.
Red and ivory fabric textures.
Traditional Bengali calligraphy-inspired headings.

Avoid excessive visual clutter.

Use elegant transitions, subtle shadows and premium typography.

5. Website structure and pages
PAGE 1: Grand invitation opening

Create a full-screen invitation cover.

Design:

Ivory parchment background.
Decorative red and gold alpana border.
Traditional Bengali motifs.
Animated lotus or floral decorations.
A premium envelope-style invitation reveal.

Display:

শুভ বিবাহ

Chandan Banerjee

&

Isheetaa Seal

22 – 25 February 2027

Tarakeshwar, Hooghly, West Bengal

Add a button:

"Open Wedding Invitation"

On clicking:

Animate the invitation opening.
Reveal the main wedding website.
Start optional background music only after user interaction.
Display a smooth transition.

Include a skip-animation option for accessibility.

PAGE 2: Welcome and couple introduction

Create a beautiful hero section with:

"Two Souls, One Beautiful Journey"

"With immense joy, we invite you to celebrate the wedding of Chandan and Isheetaa."

Show:

Groom's name.
Bride's name.
Wedding date.
Wedding location.
Couple photograph placeholder.

Provide editable Bengali and English welcome messages.

Suggested Bengali heading:

"শুভ পরিণয়"

Suggested subtitle:

"ভালোবাসা, বিশ্বাস ও নতুন জীবনের এক সুন্দর সূচনা"

PAGE 3: Countdown timer

Build a live countdown to 22 February 2027.

Display:

Days
Hours
Minutes
Seconds

Requirements:

Update every second.
Use the Asia/Kolkata timezone.
Display a celebratory wedding message when the countdown reaches zero.
Ensure the countdown behaves correctly after the wedding date has passed.
PAGE 4: Four-day wedding celebration

Create an elegant vertical timeline or four individual event cards.

Event 1:

Date: 22 February 2027
Name: Gaye Holud / Haldi
Additional event: Wedding Ceremony

Event 2:

Date: 23 February 2027
Name: Bidai Ceremony

Event 3:

Date: 24 February 2027
Name: Vat / Kapor Ceremony

Event 4:

Date: 25 February 2027
Name: Wedding Reception

Each event card should include:

Event title.
Date.
Editable event time.
Editable venue.
Short Bengali and English descriptions.
Relevant traditional decorative illustration.
Google Maps directions button.

Use placeholders for missing times and addresses.

Do not display incomplete venue information as confirmed information.

PAGE 5: Bride and groom story

Create a romantic section titled:

"Our Story"

Include:

Groom introduction.
Bride introduction.
Their journey together.
A beautiful timeline.
Optional photographs.

All text and photographs should be editable.

Do not fabricate their personal story. Use clearly marked sample placeholders until real information is provided.

PAGE 6: Photo gallery

Create a beautiful responsive gallery.

Requirements:

Masonry or grid layout.
Image lightbox.
Previous and next navigation.
Smooth image transitions.
Mobile swipe support.
Optimized image loading.

Use temporary sample placeholders until actual couple photographs are uploaded.

PAGE 7: RSVP

Create an RSVP section titled:

"We Would Love to Celebrate With You"

Form fields:

Guest name.
Number of guests.
Attendance confirmation.
Which event they plan to attend.
Optional message.

Include:

Submit button.
Success and error feedback.
Form validation.

IMPORTANT: GitHub Pages is a static hosting service and cannot independently store submissions securely.

Implement RSVP using an editable external Google Forms URL or another free-tier form service. Provide a working WhatsApp RSVP fallback with a prefilled message.

Do not pretend submissions have been saved if no backend is configured.

Do not expose private credentials or API keys in frontend code.

PAGE 8: Wedding venue and directions

Create a venue section.

Location: Tarakeshwar, Hooghly, West Bengal, India.

Add editable individual venue addresses for all four events.

Create buttons that open Google Maps using the configured venue address.

Use Google Maps search URLs rather than requiring a paid Maps API key.

Do not invent venue addresses or map pins.

PAGE 9: WhatsApp and contact section

Create a contact section.

Include editable fields:

Groom's contact.
Bride's contact.
Family contact.

Add WhatsApp buttons with prefilled messages.

If a phone number is missing, hide that particular contact button.

Use international phone-number formatting.

PAGE 10: Wedding music

Provide optional background music.

Requirements:

Traditional Bengali wedding instrumental music.
Play/pause button.
Mute/unmute button.
Volume control.
Music state indicator.

Use original or properly licensed royalty-free music only.

Do not autoplay sound before a user interaction.

If no audio file is configured, hide the music player gracefully.

PAGE 11: Downloadable invitation PDF

Create a professionally designed printable wedding invitation.

Requirements:

A4 portrait layout.
Bengali and English text.
Couple's names.
Wedding dates.
All four ceremonies.
Venue and contact information.
Royal red, ivory and gold styling.
Alpana decorations.
Print-friendly layout.

Add a button:

"Download Wedding Invitation PDF"

Generate a PDF or provide a print-to-PDF experience that works without paid services.

Ensure Bengali characters render correctly in the exported document. Include an appropriate Bengali font or use a reliable print-compatible font-loading strategy.

6. Language system

Support two languages:

English
বাংলা (Bengali)

Add a language switcher in the navigation.

All navigation labels, event descriptions, buttons, headings and invitation messages should change when the language is switched.

Store translations in separate structured files.

Use accurate, natural Bengali phrasing. Avoid machine-translated or culturally inappropriate language.

7. Navigation and user experience

Create a clean navigation menu:

Home
Our Story
Celebrations
Gallery
Venue
RSVP
Contact

Requirements:

Smooth scrolling.
Mobile hamburger menu.
Sticky navigation.
Active section indication.
Back-to-top button.
Accessible controls.
Reduced-motion support.
8. Central configuration system

Create a single editable configuration file, for example:

src/data/weddingConfig.js

It must contain:

Groom name.
Bride name.
Wedding year.
Wedding location.
Family names.
Event dates.
Event names.
Event descriptions.
Event times.
Event venues.
Contact numbers.
Google Maps addresses.
Couple photographs.
Gallery photographs.
Background music URL.
RSVP form URL.
Language settings.

The entire website must use this configuration instead of hardcoding information in individual components.

Make it easy for a non-technical person to update missing details later.

9. Free deployment requirements

The website must be deployable using GitHub Pages.

Provide:

Complete source code.
package.json.
Vite configuration.
Correct GitHub Pages base path.
GitHub Actions deployment workflow.
README.md.
Local development instructions.
GitHub repository setup instructions.
Deployment instructions.

Ensure the deployed website works at:

https://YOUR-GITHUB-USERNAME.github.io/YOUR-REPOSITORY-NAME/

Do not assume a custom domain.

Do not require paid hosting, a paid database or paid API credentials.

10. Performance and security

Requirements:

Mobile-first responsive design.
Optimized images.
Lazy loading.
Fast page loading.
Semantic HTML.
Accessible color contrast.
Keyboard navigation.
Reduced-motion support.
No unnecessary trackers.
No hardcoded secrets.
No fake RSVP success messages.
Graceful handling of missing images and unavailable audio.
11. Project structure

Use a clean structure similar to:

src/ components/ Navbar.jsx InvitationCover.jsx Hero.jsx Countdown.jsx EventTimeline.jsx OurStory.jsx Gallery.jsx RSVP.jsx Venue.jsx Contact.jsx MusicPlayer.jsx Footer.jsx LanguageSwitcher.jsx

data/ weddingConfig.js translations.js

assets/ images/ audio/ fonts/

styles/ global.css animations.css

App.jsx main.jsx

public/ images/ audio/

.github/ workflows/ deploy.yml

README.md package.json vite.config.js

You may improve this structure where appropriate.

12. Final delivery instructions

Do not deliver only a mockup or static screenshot.

Build the actual functioning website.

Work in the following order:

Set up the project.
Build the complete responsive design.
Implement all components.
Implement language switching.
Implement the countdown.
Implement the event timeline.
Implement the gallery.
Implement RSVP integration and fallback.
Implement Google Maps links.
Implement WhatsApp contact buttons.
Implement invitation PDF export.
Implement optional music controls.
Test desktop and mobile layouts.
Test missing-information states.
Configure GitHub Pages deployment.
Write a complete README.

Before finishing:

Verify all navigation links.
Verify all event dates.
Verify the countdown target.
Verify the Bengali font rendering.
Verify the PDF output.
Verify that missing details do not break the page.
Verify the GitHub Pages deployment configuration.

The finished result must look like a premium, professionally designed Bengali wedding invitation website, not a generic website template.

Final priority: Beautiful design, Bengali cultural authenticity, smooth animations, reliable mobile experience, easy editing and genuinely free hosting./login