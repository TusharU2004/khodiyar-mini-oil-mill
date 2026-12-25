'use client';

import Link from 'next/link';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { useLanguage } from '../components/i18n/LanguageProvider';
import { trackEvent } from '@/lib/analytics';

export function FaqCtaCard() {
  const { t } = useLanguage();

  return (
    <div className="faq-cta-card">
      <div>
        <h3>{t.inner.faqCtaTitle}</h3>
        <p>{t.inner.faqCtaSub}</p>
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <a
          href="https://wa.me/917043169204?text=Hello%20Khodiyar%20Oil%20Mill!%20I%20have%20a%20question."
          target="_blank"
          rel="noreferrer"
          className="btn btn-gold btn-sm"
          onClick={() => trackEvent('whatsapp_click', { source: 'faq_page' })}
        >
          <MessageCircle size={16} />
          {t.inner.faqCtaWa}
        </a>
        <Link href="/contact" className="btn btn-outline-light btn-sm">
          {t.inner.faqCtaForm}
          <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
