import Script from 'next/script';
import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import FaqAccordion from './FaqAccordion';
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
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow on-dark">Helpful Answers</span>
            <h1>Frequently Asked Questions</h1>
            <p>
              Find clear answers about our pure groundnut oil, steam-heating
              process, pack sizes, and home delivery across Rajkot &amp; Gujarat.
            </p>
          </div>
        </section>

        <section className="faq-section">
          <div className="container">
            <FaqAccordion faqs={faqs} />

            <div className="faq-cta-card">
              <div>
                <h3>Still have a question?</h3>
                <p>
                  Our team is happy to help with orders, purity details, or bulk
                  rates.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href="https://wa.me/917043169204?text=Hello%20Khodiyar%20Oil%20Mill!%20I%20have%20a%20question."
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold btn-sm"
                >
                  <MessageCircle size={16} />
                  Ask on WhatsApp
                </a>
                <Link href="/contact" className="btn btn-outline-light btn-sm">
                  Contact Form
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
