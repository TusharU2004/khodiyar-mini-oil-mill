'use client';

import Image from "next/image";
import { Heart, Sprout } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";
import TrustStrip from "../home/TrustStrip";

const team = {
  en: [
    {
      img: "/about/f-1.png",
      name: "Pareshbhai Umretiya",
      role: "Founder",
      bio: "With decades of experience in traditional oil milling, Pareshbhai ensures every batch meets strict purity standards.",
    },
    {
      img: "/about/f-2.png",
      name: "Jayeshbhai Umretiya",
      role: "Founder",
      bio: "Jayeshbhai manages direct sourcing from local farmers, ensuring only premium quality groundnuts enter the mill.",
    },
    {
      img: "/about/f-3.png",
      name: "Tushar Umretiya",
      role: "Operations & Quality",
      bio: "Tushar oversees daily operations and maintains quality control by pairing modern management with traditional methods.",
    },
    {
      img: "/about/f-4.png",
      name: "Brijesh Umretiya",
      role: "Sales & Marketing",
      bio: "Brijesh focuses on customer relationships and spreading awareness about pure groundnut oil across Gujarat.",
    },
  ],
  gu: [
    {
      img: "/about/f-1.png",
      name: "પરેશભાઈ ઉમરેટીયા",
      role: "સ્થાપક",
      bio: "પરંપરાગત ઓઇલ મિલિંગના દાયકાઓના અનુભવ સાથે પરેશભાઈ દરેક બેચની શુદ્ધતા સુનિશ્ચિત કરે છે.",
    },
    {
      img: "/about/f-2.png",
      name: "જયેશભાઈ ઉમરેટીયા",
      role: "સ્થાપક",
      bio: "જયેશભાઈ સ્થાનિક ખેડૂતો પાસેથી સીધી મગફળીની ખરીદી સંભાળે છે જેથી શ્રેષ્ઠ ગુણવત્તા જ મિલમાં આવે.",
    },
    {
      img: "/about/f-3.png",
      name: "તુષાર ઉમરેટીયા",
      role: "ઓપરેશન્સ અને ગુણવત્તા",
      bio: "તુષાર દૈનિક કામગીરી અને ગુણવત્તા નિયંત્રણ સંભાળે છે, આધુનિક મેનેજમેન્ટ સાથે પરંપરાગત રીત જાળવીને.",
    },
    {
      img: "/about/f-4.png",
      name: "બ્રિજેશ ઉમરેટીયા",
      role: "વેચાણ અને માર્કેટિંગ",
      bio: "બ્રિજેશ ગ્રાહક સંબંધો અને સમગ્ર ગુજરાતમાં શુદ્ધ સીંગતેલ અંગે જાગૃતિ ફેલાવવાનું કાર્ય કરે છે.",
    },
  ],
};

export default function AboutContent() {
  const { lang, t } = useLanguage();
  const members = team[lang] || team.en;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow on-dark">{t.inner.aboutEyebrow}</span>
          <h1>{t.inner.aboutTitle}</h1>
          <p>{t.inner.aboutLead}</p>
        </div>
      </section>

      <TrustStrip />

      <section>
        <div className="container">
          <div className="about-story-grid">
            <div className="about-info-card">
              <div className="feature-icon-wrap" style={{ marginBottom: "1.1rem" }}>
                <Sprout size={24} />
              </div>
              <h2>{t.inner.storyTitle}</h2>
              <p>{t.inner.storyBody}</p>
            </div>

            <div className="about-info-card">
              <div className="feature-icon-wrap" style={{ marginBottom: "1.1rem" }}>
                <Heart size={24} />
              </div>
              <h2>{t.inner.missionTitle}</h2>
              <p>{t.inner.missionBody}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="founders-section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">{t.inner.teamEyebrow}</span>
            <h2>{t.inner.teamTitle}</h2>
            <div className="section-divider"></div>
            <p className="section-lead">{t.inner.teamLead}</p>
          </div>

          <div className="founders-grid">
            {members.map((member) => (
              <article className="founder-card" key={member.img}>
                <div className="founder-avatar-wrap">
                  <Image
                    src={member.img}
                    alt={`${member.name} - ${member.role} at Khodiyar Oil Mill`}
                    width={132}
                    height={132}
                  />
                </div>
                <h3>{member.name}</h3>
                <span className="founder-role">{member.role}</span>
                <p>{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
