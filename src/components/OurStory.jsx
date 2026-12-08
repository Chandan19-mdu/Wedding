import { Heart } from "lucide-react";
import config from "../data/weddingConfig.js";
import { useLang } from "../context/LanguageContext.jsx";
import SectionHeading from "./SectionHeading.jsx";
import SmartImage from "./SmartImage.jsx";
import { Lotus, ShankhaPola, FrameCorners } from "./Ornaments.jsx";

function SampleBadge() {
  const { t } = useLang();
  if (!config.story.isSample) return null;
  return <span className="sample-badge">{t("story.sample")}</span>;
}

function PersonCard({ person, roleKey, intro, art }) {
  const { t, p } = useLang();
  return (
    <article className="person-card reveal">
      <FrameCorners />
      <div className="person-photo">
        <SmartImage
          src={person.photo}
          alt={p(person.name)}
          fallback={<div className="person-photo-fallback">{art}</div>}
        />
      </div>
      <p className="kicker">{t(roleKey)}</p>
      <h3 className="script-name">{p(person.name)}</h3>
      {p(person.parents) && <p className="person-parents">{p(person.parents)}</p>}
      {p(intro) && <p className="person-intro">{p(intro)}</p>}
      <SampleBadge />
    </article>
  );
}

export default function OurStory() {
  const { t, p } = useLang();
  const { groom, bride } = config.couple;
  const { story } = config;

  return (
    <section id="story" className="section story fabric-ivory" aria-labelledby="story-title">
      <div className="container">
        <SectionHeading id="story-title" kicker={t("story.kicker")} title={t("story.title")} tkey="story.title" />

        <div className="couple-cards">
          <PersonCard person={groom} roleKey="story.groom" intro={story.groomIntro} art={<Lotus size={90} />} />
          <div className="couple-heart" aria-hidden="true">
            <Heart size={28} fill="currentColor" />
          </div>
          <PersonCard person={bride} roleKey="story.bride" intro={story.brideIntro} art={<ShankhaPola size={110} />} />
        </div>

        <h3 className="subheading reveal">{t("story.journey")}</h3>
        <ol className="story-timeline">
          {story.milestones.map((m, i) => (
            <li className="story-step reveal" key={i}>
              <span className="story-marker" aria-hidden="true">
                <Heart size={14} fill="currentColor" />
              </span>
              <div className="story-content">
                {p(m.date) && <p className="story-date">{p(m.date)}</p>}
                <h4>{p(m.title)}</h4>
                <SmartImage src={m.photo} alt={p(m.title)} className="story-photo" />
                {p(m.text) && <p>{p(m.text)}</p>}
              </div>
            </li>
          ))}
        </ol>
        {story.isSample && (
          <p className="center reveal">
            <SampleBadge />
          </p>
        )}
      </div>
    </section>
  );
}
