'use client';

import { useRef, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Star, ExternalLink } from 'lucide-react';
import { useLanguage } from '../components/i18n/LanguageProvider';
import { trackEvent } from '@/lib/analytics';

function StarRow({ rating }) {
  const full = Math.round(Number(rating) || 0);
  return (
    <p className="stars" aria-label={`Rating ${full} out of 5`}>
      {'★★★★★☆☆☆☆☆'.slice(5 - full, 10 - full)}
    </p>
  );
}

function formatDate(d) {
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function getInitial(name) {
  const trimmed = (name || '').trim();
  return trimmed ? trimmed.charAt(0).toUpperCase() : 'K';
}

const fallbackReviews = [
  {
    author_name: 'Tushar',
    date: '2025-07-07',
    rating: 5,
    text: 'Consistent aroma and pure homemade taste. Always fresh from the mill.',
  },
  {
    author_name: 'Rajesh Patel',
    date: '2025-10-15',
    rating: 5,
    text: 'Exceptional quality groundnut oil. The traditional steam heating really preserves authentic taste!',
  },
  {
    author_name: 'Jenil Umretiya',
    date: '2025-06-10',
    rating: 5,
    text: 'I have the best experience buying directly from the mill. Honest quality and timely delivery.',
  },
];

export default function Testimonials({ initialReviews = [] }) {
  const { t } = useLanguage();
  const trackRef = useRef(null);

  const displayed = useMemo(() => {
    const source = initialReviews.length > 0 ? initialReviews : fallbackReviews;
    return [...source].sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));
  }, [initialReviews]);

  const total = displayed.length;
  const avg =
    total === 0
      ? 0
      : Math.round(
          (displayed.reduce((s, r) => s + (Number(r.rating) || 0), 0) / total) * 10
        ) / 10;

  const scrollByCards = (dir = 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.testimonial-card');
    if (!card) return;
    const cardWidth = card.getBoundingClientRect().width + 20;
    el.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
  };

  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Star size={13} fill="currentColor" />
            {t.reviews.eyebrow}
          </span>
          <h2>{t.reviews.title}</h2>
          <div className="section-divider"></div>
          <p className="section-lead">{t.reviews.lead}</p>

          {total > 0 && (
            <div className="rating-summary">
              <span className="rating-stars-gold">★★★★★</span>
              <span>
                <strong>{avg.toFixed(1)}</strong> / 5 average from{' '}
                <strong>{total}</strong> customer reviews
              </span>
            </div>
          )}
        </div>

        <div className="carousel">
          <button
            type="button"
            className="nav-btn prev"
            onClick={() => scrollByCards(-1)}
            aria-label="Previous reviews"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="track" ref={trackRef}>
            {displayed.map((r, i) => (
              <article className="testimonial-card" key={`${r.author_name}-${i}`}>
                <div>
                  <StarRow rating={r.rating} />
                  {r.text && <p className="testimonial-quote">“{r.text}”</p>}
                </div>

                <div className="testimonial-author">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {getInitial(r.author_name)}
                  </div>
                  <div>
                    <h4>{r.author_name}</h4>
                    <p className="date">{formatDate(r.date)}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="nav-btn next"
            onClick={() => scrollByCards(1)}
            aria-label="Next reviews"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.25rem' }}>
          <a
            href="https://maps.google.com/?q=Jay+Khodiyal+mini+oil+mill+Motavadala+Kalavad+Jamnagar"
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline btn-sm"
            onClick={() => trackEvent('google_review_click', { source: 'testimonials' })}
          >
            <Star size={15} fill="currentColor" style={{ color: 'var(--gold)' }} />
            {t.reviews.googleBtn}
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
