'use client';

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";

const processSteps = {
  en: [
    {
      step: 1,
      title: "Sourcing Quality Groundnuts",
      description:
        "Our process begins at the source. We buy only premium quality groundnuts directly from trusted local farmers in Gujarat.",
      imgSrc: "/process/step-1.webp",
      imgAlt: "Local farmers supplying quality groundnuts in Gujarat",
    },
    {
      step: 2,
      title: "Cleaning the Groundnuts",
      description:
        "The sourced groundnuts are thoroughly cleaned to remove dust and impurities, ensuring only the best seeds move forward.",
      imgSrc: "/process/step-2.webp",
      imgAlt: "Cleaned groundnuts prepared for oil extraction",
    },
    {
      step: 3,
      title: "Traditional Steam Extraction",
      description:
        "We use a traditional steam heating method to gently extract oil without chemicals or excessive heat, preserving nutrition and aroma.",
      imgSrc: "/process/step-3.webp",
      imgAlt: "Traditional steam heating process for groundnut oil extraction",
    },
    {
      step: 4,
      title: "Cotton Cloth Filtering",
      description:
        "The extracted oil is filtered through clean cotton cloth to remove solid particles naturally.",
      imgSrc: "/process/step-4.webp",
      imgAlt: "Groundnut oil filtered through cotton cloth",
    },
    {
      step: 5,
      title: "Final Filtration",
      description:
        "A final filtration step ensures crystal-clear, pure groundnut oil with consistent quality in every batch.",
      imgSrc: "/process/step-5.webp",
      imgAlt: "Pure and clear groundnut oil after final filtration",
    },
    {
      step: 6,
      title: "Hygienic Packaging",
      description:
        "The oil is hygienically packed in 1L bottles, 5L cans, and 15Kg tins, ready for delivery across Rajkot and nearby areas.",
      imgSrc: "/process/step-6.webp",
      imgAlt: "Hygienic packaging of groundnut oil at Khodiyar Oil Mill",
    },
  ],
  gu: [
    {
      step: 1,
      title: "ઉત્તમ મગફળીની પસંદગી",
      description:
        "અમારી પ્રક્રિયાની શરૂઆત ખેતરથી થાય છે. અમે ગુજરાતના વિશ્વસનીય સ્થાનિક ખેડૂતો પાસેથી સીધી શ્રેષ્ઠ મગફળી ખરીદીએ છીએ.",
      imgSrc: "/process/step-1.webp",
      imgAlt: "ગુજરાતના ખેડૂતો પાસેથી મગફળીની ખરીદી",
    },
    {
      step: 2,
      title: "મગફળીની સફાઈ",
      description:
        "ખરીદેલી મગફળીમાંથી ધૂળ અને કચરો સંપૂર્ણ દૂર કરવામાં આવે છે, જેથી માત્ર શ્રેષ્ઠ દાણા જ આગળ વધે.",
      imgSrc: "/process/step-2.webp",
      imgAlt: "તેલ માટે સાફ કરેલી મગફળી",
    },
    {
      step: 3,
      title: "પરંપરાગત સ્ટીમ એક્સટ્રેક્શન",
      description:
        "કેમિકલ કે વધુ ગરમી વગર હળવી વરાળ (સ્ટીમ હીટિંગ)થી તેલ કાઢવામાં આવે છે જેથી પોષક તત્વો અને અસલી સુગંધ જળવાય.",
      imgSrc: "/process/step-3.webp",
      imgAlt: "પરંપરાગત સ્ટીમ હીટિંગ સીંગતેલ પ્રક્રિયા",
    },
    {
      step: 4,
      title: "સુતરાઉ કાપડથી ગાળણ",
      description:
        "કાઢેલા તેલને સ્વચ્છ સુતરાઉ કાપડમાંથી કુદરતી રીતે ગાળવામાં આવે છે જેથી ઘન કણો દૂર થાય.",
      imgSrc: "/process/step-4.webp",
      imgAlt: "સુતરાઉ કાપડથી સીંગતેલ ગાળણ",
    },
    {
      step: 5,
      title: "અંતિમ ફિલ્ટ્રેશન",
      description:
        "અંતિમ ગાળણ પગલાથી દરેક બેચમાં પારદર્શક, શુદ્ધ અને સમાન ગુણવત્તાનું સીંગતેલ મળે છે.",
      imgSrc: "/process/step-5.webp",
      imgAlt: "શુદ્ધ અને પારદર્શક સીંગતેલ",
    },
    {
      step: 6,
      title: "સ્વચ્છ પેકિંગ",
      description:
        "તેલને સ્વચ્છતાથી ૧ લિટર બોટલ, ૫ લિટર કેન અને ૧૫ કિલો ટીનમાં પેક કરીને રાજકોટ અને આસપાસ ડિલિવરી માટે તૈયાર કરાય છે.",
      imgSrc: "/process/step-6.webp",
      imgAlt: "ખોડિયાર ઓઇલ મિલમાં સીંગતેલ પેકિંગ",
    },
  ],
};

export default function ProcessContent() {
  const { lang, t } = useLanguage();
  const steps = processSteps[lang] || processSteps.en;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow on-dark">{t.inner.processEyebrow}</span>
          <h1>{t.inner.processTitle}</h1>
          <p>{t.inner.processLead}</p>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <div className="process-steps">
            {steps.map((item) => (
              <article className="process-step-card" key={item.step}>
                <div className="step-image">
                  <Image
                    src={item.imgSrc}
                    alt={item.imgAlt}
                    width={520}
                    height={390}
                  />
                </div>

                <div className="step-text">
                  <span className="step-badge">
                    {lang === "gu" ? `પગલું ૦${item.step} / ૦૬` : `Step 0${item.step} of 06`}
                  </span>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="faq-cta-card" style={{ maxWidth: 1040 }}>
            <div>
              <h3>{t.inner.processCtaTitle}</h3>
              <p>{t.inner.processCtaSub}</p>
            </div>
            <Link href="/product" className="btn btn-gold">
              {t.inner.processCtaBtn}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
