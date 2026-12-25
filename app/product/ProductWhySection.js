'use client';

import { ShieldCheck, Truck, Flame } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";

const cards = {
  en: [
    {
      icon: Flame,
      title: "Traditional Steam Extraction",
      text: "Gentle steam heating preserves natural nutrients, golden colour, and authentic nutty aroma — never chemically refined.",
    },
    {
      icon: ShieldCheck,
      title: "Zero Chemicals or Additives",
      text: "Free from preservatives, artificial flavouring, or blending. Safe and wholesome for daily frying, tadka, and family meals.",
    },
    {
      icon: Truck,
      title: "Home & Wholesale Delivery",
      text: "Available in 1L, 5L, and 15Kg tins for homes, restaurants, caterers, and retailers across Gujarat.",
    },
  ],
  gu: [
    {
      icon: Flame,
      title: "પરંપરાગત સ્ટીમ એક્સટ્રેક્શન",
      text: "હળવી વરાળ પદ્ધતિથી કુદરતી પોષક તત્વો, સોનેરી રંગ અને અસલી સુગંધ જળવાઈ રહે છે — ક્યારેય કેમિકલ રિફાઇનિંગ નથી થતું.",
    },
    {
      icon: ShieldCheck,
      title: "ઝીરો કેમિકલ કે મિલાવટ",
      text: "કોઈ પ્રિઝર્વેટિવ, કૃત્રિમ સુગંધ કે મિલાવટ નહીં. રોજિંદા વઘાર, તળવા અને પરિવારના ભોજન માટે સંપૂર્ણ સલામત.",
    },
    {
      icon: Truck,
      title: "હોમ અને હોલસેલ ડિલિવરી",
      text: "ઘરો, હોટલો, કેટરર્સ અને દુકાનો માટે ૧ લિટર, ૫ લિટર અને ૧૫ કિલો ટીનમાં સમગ્ર ગુજરાતમાં ઉપલબ્ધ.",
    },
  ],
};

export default function ProductWhySection() {
  const { lang, t } = useLanguage();
  const list = cards[lang] || cards.en;

  return (
    <section className="product-info-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.inner.productWhyEyebrow}</span>
          <h2>{t.inner.productWhyTitle}</h2>
          <div className="section-divider"></div>
        </div>

        <div className="product-info-grid">
          {list.map(({ icon: Icon, title, text }) => (
            <div className="product-info-card" key={title}>
              <div className="feature-icon-wrap" style={{ marginBottom: "1rem" }}>
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
