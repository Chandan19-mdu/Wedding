import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "./context/LanguageContext.jsx";
import useReveal from "./hooks/useReveal.js";
import config from "./data/weddingConfig.js";
import InvitationCover from "./components/InvitationCover.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Countdown from "./components/Countdown.jsx";
import EventTimeline from "./components/EventTimeline.jsx";
import OurStory from "./components/OurStory.jsx";
import Gallery from "./components/Gallery.jsx";
import Venue from "./components/Venue.jsx";
import Invitation from "./components/Invitation.jsx";
import Contact from "./components/Contact.jsx";
import { SareeBorder } from "./components/SectionHeading.jsx";
import InvitationDownload from "./components/InvitationDownload.jsx";
import Footer, { BackToTop } from "./components/Footer.jsx";
import MusicPlayer from "./components/MusicPlayer.jsx";
import PrintableInvitation from "./components/PrintableInvitation.jsx";

export default function App() {
  const { lang } = useLang();
  const [opened, setOpened] = useState(false);
  const musicRef = useRef(null);

  useReveal(opened);

  // Called synchronously inside the "Open" click so browsers allow audio to start.
  const handleOpen = useCallback(() => {
    if (config.music.playWhenInvitationOpens) musicRef.current?.play();
  }, []);

  const handleDone = useCallback(() => {
    setOpened(true);
    window.scrollTo(0, 0);
  }, []);

  // Move keyboard focus into the page once it is no longer inert
  useEffect(() => {
    if (opened) document.getElementById("main")?.focus({ preventScroll: true });
  }, [opened]);

  return (
    <div className={`app lang-${lang}`}>
      <a href="#main" className="skip-link">
        {lang === "bn" ? "মূল অংশে যান" : "Skip to content"}
      </a>
      {!opened && <InvitationCover onOpen={handleOpen} onDone={handleDone} />}

      <div className="site" aria-hidden={!opened} inert={!opened ? "" : undefined}>
        <Navbar ready={opened} />
        <main id="main" tabIndex={-1}>
          <Hero />
          <Countdown />
          <OurStory />
          <SareeBorder />
          <EventTimeline />
          <SareeBorder />
          <Gallery />
          <SareeBorder />
          <Venue />
          <Invitation />
          <Contact />
          <InvitationDownload />
        </main>
        <Footer />
        <BackToTop />
      </div>

      <MusicPlayer ref={musicRef} visible={opened} />
      <PrintableInvitation />
    </div>
  );
}
