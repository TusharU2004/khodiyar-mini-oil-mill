import Script from 'next/script';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import InnerPageHero from '../components/i18n/InnerPageHero';
import FaqAccordion from './FaqAccordion';
import { FaqCtaCard } from './FaqCtaCard';
import { getPublicFaqs } from '@/lib/publicData';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Frequently Asked Questions',
  description:
    'Get answers about Khodiyar Oil Mill pure groundnut oil, traditional steam-heating extraction, pack sizes, storage, and free delivery in Rajkot & Gujarat.',
  alternates: {
    canonical: '/faq',
  },
};

export default async function FAQPage() {
  const faqs = await getPublicFaqs();

  const faqSchema =
    faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      {faqSchema && (
        <Script
          id="faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />
      )}

      <Header />
      <main>
        <InnerPageHero
          eyebrowKey="faqEyebrow"
          titleKey="faqTitle"
          leadKey="faqLead"
        />

        <section className="faq-section">
          <div className="container">
            <FaqAccordion faqs={faqs} />
            <FaqCtaCard />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
