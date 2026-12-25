'use client';

import Link from "next/link";
import { Truck, ShieldCheck, RefreshCw, CreditCard, MessageCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

const content = {
  en: [
    {
      icon: Truck,
      title: "Delivery Areas & Timing",
      bullets: [
        "Free home delivery across Rajkot city, Kalavad town, and nearby areas on qualifying orders.",
        "Outstation dispatch available to Jamnagar, Ahmedabad, Gandhinagar, Surat, and across Gujarat via trusted transport.",
        "Orders confirmed on WhatsApp or phone are typically dispatched from the next fresh mill batch.",
      ],
    },
    {
      icon: ShieldCheck,
      title: "100% Purity & Freshness Promise",
      bullets: [
        "Every bottle, can, and 15Kg tin is filled from pure, unrefined, steam-heated groundnut oil sourced from Gujarat farmers.",
        "No chemical solvents, mineral oils, palm oil blending, preservatives, or artificial flavours are ever used.",
        "Store tightly sealed in a cool, dry place away from direct sunlight for maximum aroma and shelf life.",
      ],
    },
    {
      icon: RefreshCw,
      title: "Damaged or Leaking Pack Replacement",
      bullets: [
        "Please inspect your 1L bottle, 5L can, or 15Kg tin seal at delivery.",
        "If any pack arrives damaged or leaking during transit, send a clear photo on WhatsApp within 24 hours of delivery.",
        "Verified transit damage is replaced promptly at no extra cost.",
      ],
    },
    {
      icon: CreditCard,
      title: "Pricing, Payment & Bulk Orders",
      bullets: [
        "Groundnut oil prices vary with seasonal peanut market rates — we confirm today's exact fresh-batch rate before dispatch.",
        "Orders are confirmed directly via phone or WhatsApp (Cash on Delivery / UPI options shared during confirmation).",
        "Special wholesale rates are available for 15Kg tins supplied to hotels, caterers, sweet shops, and housing societies.",
      ],
    },
  ],
  gu: [
    {
      icon: Truck,
      title: "ડિલિવરી વિસ્તાર અને સમય",
      bullets: [
        "રાજકોટ શહેર, કાલાવડ અને આસપાસના વિસ્તારોમાં યોગ્ય ઓર્ડર પર ફ્રી હોમ ડિલિવરી.",
        "જામનગર, અમદાવાદ, ગાંધીનગર, સુરત અને સમગ્ર ગુજરાતમાં વિશ્વસનીય ટ્રાન્સપોર્ટ દ્વારા ડિસ્પેચ ઉપલબ્ધ.",
        "WhatsApp અથવા ફોન પર કન્ફર્મ થયેલા ઓર્ડર આગામી તાજી બેચમાંથી રવાના કરવામાં આવે છે.",
      ],
    },
    {
      icon: ShieldCheck,
      title: "૧૦૦% શુદ્ધતા અને તાજગી વચન",
      bullets: [
        "દરેક બોટલ, કેન અને ૧૫ કિલો ટીન ગુજરાતના ખેડૂતોની મગફળીમાંથી બનેલા શુદ્ધ, અનરિફાઇન્ડ સ્ટીમ-હીટેડ સીંગતેલથી ભરવામાં આવે છે.",
        "કોઈ કેમિકલ, મિનરલ ઓઇલ, પામ ઓઇલ મિલાવટ, પ્રિઝર્વેટિવ કે કૃત્રિમ સુગંધનો ઉપયોગ ક્યારેય થતો નથી.",
        "શ્રેષ્ઠ સુગંધ અને તાજગી માટે ઢાંકણ બરાબર બંધ કરી ઠંડી અને સૂકી જગ્યાએ રાખવું.",
      ],
    },
    {
      icon: RefreshCw,
      title: "ડેમેજ કે લીકેજ રિપ્લેસમેન્ટ",
      bullets: [
        "ડિલિવરી સમયે કૃપા કરીને ૧ લિટર બોટલ, ૫ લિટર કેન કે ૧૫ કિલો ટીનનું સીલ તપાસી લેવું.",
        "જો પરિવહન દરમિયાન કોઈ પેક ડેમેજ કે લીક થાય, તો ડિલિવરીના ૨૪ કલાકમાં WhatsApp પર ફોટો મોકલવો.",
        "ચકાસણી બાદ કોઈ વધારાના ચાર્જ વગર તરત જ નવું પેક બદલી આપવામાં આવશે.",
      ],
    },
    {
      icon: CreditCard,
      title: "ભાવ, પેમેન્ટ અને બલ્ક ઓર્ડર",
      bullets: [
        "સીંગતેલનો ભાવ મગફળીના બજાર ભાવ મુજબ બદલાય છે — ડિસ્પેચ પહેલાં અમે આજનો તાજો ભાવ કન્ફર્મ કરીએ છીએ.",
        "ઓર્ડર સીધો ફોન અથવા WhatsApp દ્વારા કન્ફર્મ થાય છે (કૅશ ઓન ડિલિવરી / UPI વિકલ્પ કન્ફર્મેશન સમયે જણાવવામાં આવે છે).",
        "હોટલ, કેટરર્સ, ફરસાણની દુકાનો અને સોસાયટીઓ માટે ૧૫ કિલો ટીન પર ખાસ હોલસેલ ભાવ ઉપલબ્ધ છે.",
      ],
    },
  ],
};

export default function DeliveryPolicyContent() {
  const { lang, t } = useLanguage();
  const blocks = content[lang] || content.en;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow on-dark">{t.inner.policyEyebrow}</span>
          <h1>{t.inner.policyTitle}</h1>
          <p>{t.inner.policyLead}</p>
        </div>
      </section>

      <section style={{ background: "var(--bg-cream)" }}>
        <div className="container" style={{ maxWidth: 920 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {blocks.map(({ icon: Icon, title, bullets }) => (
              <article className="guide-content" key={title}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "1rem" }}>
                  <div className="feature-icon-wrap" style={{ marginBottom: 0, width: 48, height: 48 }}>
                    <Icon size={22} />
                  </div>
                  <h2 style={{ margin: 0, fontSize: "1.45rem" }}>{title}</h2>
                </div>
                <ul
                  style={{
                    paddingLeft: "1.25rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.55rem",
                    color: "var(--ink-muted)",
                    fontSize: "0.95rem",
                    lineHeight: 1.7,
                  }}
                >
                  {bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="faq-cta-card" style={{ maxWidth: "100%" }}>
            <div>
              <h3>{t.inner.faqCtaTitle}</h3>
              <p>{t.inner.faqCtaSub}</p>
            </div>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <a
                href="https://wa.me/917043169204?text=Hello%20Khodiyar%20Oil%20Mill!%20I%20have%20a%20question%20about%20delivery%20to%20my%20area."
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold btn-sm"
                onClick={() => trackEvent("whatsapp_click", { source: "delivery_policy" })}
              >
                <MessageCircle size={16} />
                {t.inner.faqCtaWa}
              </a>
              <Link href="/product" className="btn btn-outline-light btn-sm">
                {t.inner.processCtaBtn}
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
