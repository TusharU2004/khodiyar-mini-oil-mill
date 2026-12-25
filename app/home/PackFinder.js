"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { Calculator, MessageCircle, Check } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

const FAMILY_OPTIONS = [
  { id: "small", liters: 1.5, labelKey: "f1" },
  { id: "medium", liters: 4.5, labelKey: "f2" },
  { id: "large", liters: 8.5, labelKey: "f3" },
  { id: "bulk", liters: 18, labelKey: "f4" },
];

const STYLE_OPTIONS = [
  { id: "light", multiplier: 0.8, labelKey: "s1" },
  { id: "regular", multiplier: 1.15, labelKey: "s2" },
  { id: "heavy", multiplier: 1.55, labelKey: "s3" },
];

function getRecommendation(monthlyLiters, lang) {
  if (monthlyLiters <= 2.5) {
    return {
      img: "/products/product-1l.webp",
      pack: lang === "gu" ? "૧ લિટર બોટલ (×૨)" : "1 Litre Bottle (×2)",
      rawName: "2 × 1 Liter Groundnut Oil Bottle",
      reason:
        lang === "gu"
          ? "નાના પરિવાર માટે હંમેશા તાજું તેલ વાપરવા ઉત્તમ પસંદગી."
          : "Ideal for small households who prefer opening a fresh bottle every 2 weeks.",
      highlights:
        lang === "gu"
          ? ["ઓછા વપરાશ માટે પરફેક્ટ", "લીક-પ્રૂફ બોટલ", "ફ્રી લોકલ ડિલિવરી"]
          : ["Zero waste for small kitchens", "Easy-pour bottle", "Freshly packed batch"],
    };
  }
  if (monthlyLiters <= 8) {
    return {
      img: "/products/product-5l.webp",
      pack: lang === "gu" ? "૫ લિટર ફેમિલી કેન" : "5 Litre Family Can",
      rawName: "5 Liter Groundnut Oil Can",
      reason:
        lang === "gu"
          ? "માસિક રસોઈ માટે સૌથી લોકપ્રિય અને ફાયદાકારક પેક."
          : "Our best-selling pack for monthly Gujarat cooking with great per-litre savings.",
      highlights:
        lang === "gu"
          ? ["૧ મહિના માટે યોગ્ય", "બેસ્ટ સેલર ફેમિલી પેક", "રાજકોટમાં ફ્રી ડિલિવરી"]
          : ["Fits a full month smoothly", "Most popular family pack", "Free delivery in Rajkot"],
    };
  }
  return {
    img: "/products/product-15kg.webp",
    pack: lang === "gu" ? "૧૫ કિલો બલ્ક ટીન" : "15 Kg Bulk Tin",
    rawName: "15 Kg Groundnut Oil Tin",
    reason:
      lang === "gu"
        ? "સંયુક્ત પરિવાર, ફરસાણ કે હોટલ માટે સૌથી વધુ બચત આપતું પેક."
        : "Maximum per-kg savings with tamper-evident sealing for high-usage kitchens & businesses.",
    highlights:
      lang === "gu"
        ? ["સૌથી વધુ કિંમત બચત", "સીલબંધ મેટલ ટીન", "હોલસેલ રેટ ઉપલબ્ધ"]
        : ["Maximum wholesale savings", "Tamper-evident metal tin", "Bulk supply available"],
  };
}

export default function PackFinder() {
  const { lang, t } = useLanguage();
  const [familyId, setFamilyId] = useState("medium");
  const [styleId, setStyleId] = useState("regular");

  const { monthlyLiters, rec } = useMemo(() => {
    const family = FAMILY_OPTIONS.find((f) => f.id === familyId) || FAMILY_OPTIONS[1];
    const style = STYLE_OPTIONS.find((s) => s.id === styleId) || STYLE_OPTIONS[1];
    const est = Math.max(1, Math.round(family.liters * style.multiplier * 2) / 2);
    return { monthlyLiters: est, rec: getRecommendation(est, lang) };
  }, [familyId, styleId, lang]);

  const waHref = `https://wa.me/917043169204?text=${encodeURIComponent(
    `Hello Khodiyar Oil Mill! Your Pack Finder recommended: ${rec.rawName} (~${monthlyLiters}L/month). Please share today's price and delivery time.`
  )}`;

  return (
    <section className="pack-finder-section" aria-label="Monthly Oil Pack Finder">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Calculator size={13} />
            {t.packFinder.eyebrow}
          </span>
          <h2>{t.packFinder.title}</h2>
          <div className="section-divider"></div>
          <p className="section-lead">{t.packFinder.lead}</p>
        </div>

        <div className="pack-finder-card">
          <div className="pack-finder-controls">
            <div className="finder-group">
              <div className="finder-label">{t.packFinder.familyLabel}</div>
              <div className="finder-pills">
                {FAMILY_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`finder-pill ${familyId === opt.id ? "active" : ""}`}
                    onClick={() => {
                      setFamilyId(opt.id);
                      trackEvent("pack_finder_select", { type: "family", value: opt.id });
                    }}
                  >
                    {t.packFinder[opt.labelKey]}
                  </button>
                ))}
              </div>
            </div>

            <div className="finder-group">
              <div className="finder-label">{t.packFinder.styleLabel}</div>
              <div className="finder-pills">
                {STYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`finder-pill ${styleId === opt.id ? "active" : ""}`}
                    onClick={() => {
                      setStyleId(opt.id);
                      trackEvent("pack_finder_select", { type: "style", value: opt.id });
                    }}
                  >
                    {t.packFinder[opt.labelKey]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pack-finder-result">
            <div className="finder-result-img">
              <Image
                src={rec.img}
                alt={rec.rawName}
                width={140}
                height={140}
                style={{ objectFit: "contain" }}
              />
            </div>

            <div className="finder-result-body">
              <span className="finder-result-eyebrow">{t.packFinder.resultEyebrow}</span>
              <h3>{rec.pack}</h3>
              <p className="finder-est">
                {t.packFinder.estLabel}: <strong>~{monthlyLiters} L / month</strong>
              </p>
              <p className="finder-reason">{rec.reason}</p>

              <ul className="finder-highlights">
                {rec.highlights.map((h) => (
                  <li key={h}>
                    <Check size={15} />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold btn-sm"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    source: "pack_finder",
                    product: rec.rawName,
                  })
                }
              >
                <MessageCircle size={16} />
                {t.packFinder.cta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
