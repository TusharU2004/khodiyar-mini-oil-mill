'use client';

import { ShieldCheck, Flame, Leaf, Users, Truck } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";

const ICONS = [ShieldCheck, Flame, Leaf, Users, Truck];

export default function TrustStrip() {
  const { t } = useLanguage();

  return (
    <section className="trust-strip" aria-label="Our purity promises">
      <div className="container">
        <div className="trust-grid">
          {t.trust.map((item, idx) => {
            const Icon = ICONS[idx];
            return (
              <div className="trust-item" key={idx}>
                <div className="trust-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <div className="trust-label">{item.label}</div>
                  <div className="trust-sub">{item.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
