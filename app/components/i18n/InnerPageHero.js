'use client';

import { useLanguage } from "./LanguageProvider";

export default function InnerPageHero({ eyebrowKey, titleKey, leadKey }) {
  const { t } = useLanguage();

  return (
    <section className="page-hero">
      <div className="container">
        <span className="section-eyebrow on-dark">{t.inner[eyebrowKey]}</span>
        <h1>{t.inner[titleKey]}</h1>
        <p>{t.inner[leadKey]}</p>
      </div>
    </section>
  );
}
