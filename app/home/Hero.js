'use client';

import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Truck,
  Flame,
} from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";
import styles from "./Hero.module.css";

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className={styles.heroSection}>
      <Image
        src="/global/hero-image.png"
        alt="Pure groundnut oil in Rajkot by Khodiyar Oil Mill"
        fill
        priority
        sizes="100vw"
        className={styles.heroBackgroundImage}
      />

      <div className={styles.heroOverlay}></div>

      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>
            <Sparkles size={14} />
            {t.hero.badge}
          </span>

          <h1>
            {t.hero.titleStart}{" "}
            <span className={styles.heroHighlight}>{t.hero.titleHighlight}</span>{" "}
            {t.hero.titleEnd}
          </h1>

          <p>{t.hero.desc}</p>

          <div className={styles.heroActions}>
            <Link href="/product" className="btn btn-gold">
              {t.hero.ctaPrimary}
              <ArrowRight size={17} />
            </Link>
            <a
              href="https://wa.me/917043169204?text=Hello%20Khodiyar%20Oil%20Mill!%20I%20want%20to%20order%20pure%20groundnut%20oil."
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light"
              onClick={() => trackEvent("whatsapp_click", { source: "hero" })}
            >
              <MessageCircle size={17} />
              {t.hero.ctaWa}
            </a>
          </div>

          <div className={styles.heroMeta}>
            <div className={styles.heroMetaItem}>
              <ShieldCheck size={17} />
              <span>{t.hero.meta1}</span>
            </div>
            <div className={styles.heroMetaItem}>
              <Flame size={17} />
              <span>{t.hero.meta2}</span>
            </div>
            <div className={styles.heroMetaItem}>
              <Truck size={17} />
              <span>{t.hero.meta3}</span>
            </div>
          </div>
        </div>

        <aside className={styles.heroSideCard} aria-label="Popular pack sizes">
          <div className={styles.heroSideEyebrow}>{t.hero.sideEyebrow}</div>
          <h2>{t.hero.sideTitle}</h2>

          <div className={styles.heroPackList}>
            <div className={styles.heroPackRow}>
              <div>
                <strong>{t.hero.p1Title}</strong>
                <span>{t.hero.p1Sub}</span>
              </div>
              <span className={styles.heroPackTag}>{t.hero.p1Tag}</span>
            </div>
            <div className={styles.heroPackRow}>
              <div>
                <strong>{t.hero.p2Title}</strong>
                <span>{t.hero.p2Sub}</span>
              </div>
              <span className={styles.heroPackTag}>{t.hero.p2Tag}</span>
            </div>
            <div className={styles.heroPackRow}>
              <div>
                <strong>{t.hero.p3Title}</strong>
                <span>{t.hero.p3Sub}</span>
              </div>
              <span className={styles.heroPackTag}>{t.hero.p3Tag}</span>
            </div>
          </div>

          <Link href="/product" className="btn" style={{ width: "100%" }}>
            {t.hero.sideBtn}
            <ArrowRight size={16} />
          </Link>
          <p className={styles.heroSideNote}>{t.hero.sideNote}</p>
        </aside>
      </div>
    </section>
  );
};

export default Hero;
