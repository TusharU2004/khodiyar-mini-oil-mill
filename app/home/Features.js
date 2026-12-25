'use client';

import { Leaf, ShieldCheck, Users, Check } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";

const ICONS = [Leaf, ShieldCheck, Users];

const Features = () => {
  const { t } = useLanguage();

  return (
    <section className="features-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.features.eyebrow}</span>
          <h2>{t.features.title}</h2>
          <div className="section-divider"></div>
          <p className="section-lead">{t.features.lead}</p>
        </div>

        <div className="features-grid">
          {t.features.items.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <div className="feature-card" key={idx}>
                <div className="feature-icon-wrap">
                  <Icon size={26} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="feature-meta">
                  <Check size={15} />
                  {item.note}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
