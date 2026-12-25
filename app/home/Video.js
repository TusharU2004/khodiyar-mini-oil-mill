'use client';

import { useRef, useState } from "react";
import Link from "next/link";
import { Play, ArrowRight, Sprout } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

const timelineSteps = {
  en: [
    { num: "01", title: "Farm Sourcing", desc: "Premium peanuts bought from local Gujarat farmers." },
    { num: "02", title: "Deep Cleaning", desc: "Dust and impurities carefully removed before milling." },
    { num: "03", title: "Steam Heating", desc: "Gentle extraction preserves nutrients & aroma." },
    { num: "04", title: "Cotton Filtering", desc: "Naturally strained through clean cotton cloth." },
    { num: "05", title: "Final Filtration", desc: "Crystal-clear purity without chemical bleaching." },
    { num: "06", title: "Fresh Packing", desc: "Hygienically sealed in 1L, 5L & 15Kg packs." },
  ],
  gu: [
    { num: "01", title: "મગફળીની ખરીદી", desc: "ગુજરાતના ખેડૂતો પાસેથી શ્રેષ્ઠ મગફળી." },
    { num: "02", title: "સફાઈ પ્રક્રિયા", desc: "ધૂળ અને કચરો સંપૂર્ણ દૂર કરવામાં આવે છે." },
    { num: "03", title: "સ્ટીમ હીટિંગ", desc: "હળવી વરાળથી કુદરતી સુગંધ જળવાય છે." },
    { num: "04", title: "કોટન ફિલ્ટરિંગ", desc: "સ્વચ્છ સુતરાઉ કાપડથી કુદરતી ગાળણ." },
    { num: "05", title: "ફાઇનલ ફિલ્ટ્રેશન", desc: "કેમિકલ વગર શુદ્ધ અને પારદર્શક તેલ." },
    { num: "06", title: "સ્વચ્છ પેકિંગ", desc: "૧ લિટર, ૫ લિટર અને ૧૫ કિલો ટીનમાં પેક." },
  ],
};

const Video = () => {
  const { lang, t } = useLanguage();
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    trackEvent("video_play", { source: "homepage_mill_tour" });
    setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 50);
  };

  const steps = timelineSteps[lang] || timelineSteps.en;

  return (
    <section className="story-section">
      <div className="container">
        <div className="story-split">
          <div className="story-copy">
            <span className="section-eyebrow on-dark">
              <Sprout size={14} />
              {t.video.eyebrow}
            </span>
            <h2>{t.video.title}</h2>
            <p>{t.video.desc}</p>

            <div className="story-stats">
              <div>
                <div className="story-stat-num">100%</div>
                <div className="story-stat-label">{t.video.s1}</div>
              </div>
              <div>
                <div className="story-stat-num">6-Step</div>
                <div className="story-stat-label">{t.video.s2}</div>
              </div>
              <div>
                <div className="story-stat-num">50K+</div>
                <div className="story-stat-label">{t.video.s3}</div>
              </div>
            </div>

            <Link href="/about" className="btn btn-gold">
              {t.video.btn}
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="story-video-wrap">
            <div className="story-video-card">
              <video
                ref={videoRef}
                className="story-video-el"
                src="/videos/mill-process.mp4"
                poster="/videos/mill-poster.jpg"
                controls={isPlaying}
                playsInline
                preload="metadata"
                onEnded={() => setIsPlaying(false)}
                aria-label="Traditional groundnut oil making process at Khodiyar Oil Mill"
              />

              {!isPlaying && (
                <button
                  type="button"
                  className="story-video-poster-btn"
                  onClick={handlePlay}
                  aria-label="Play Khodiyar Oil Mill process video"
                >
                  <div className="story-media-overlay">
                    <div className="story-play-badge" aria-hidden="true">
                      <Play size={28} fill="currentColor" style={{ marginLeft: 3 }} />
                    </div>
                    <p className="story-media-caption">{t.video.playTitle}</p>
                    <p className="story-media-sub">{t.video.playSub}</p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="timeline-header">
          <div>
            <span className="section-eyebrow on-dark">{t.video.timelineEyebrow}</span>
            <h3>{t.video.timelineTitle}</h3>
          </div>
          <Link href="/process" className="btn btn-outline-light btn-sm">
            {t.video.timelineBtn}
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="timeline-grid">
          {steps.map((step) => (
            <div className="timeline-step" key={step.num}>
              <span className="timeline-num">{step.num}</span>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Video;
