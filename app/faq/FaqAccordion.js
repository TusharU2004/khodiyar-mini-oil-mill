'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqAccordion({ faqs = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  if (faqs.length === 0) {
    return (
      <p style={{ textAlign: 'center', color: 'var(--ink-soft)' }}>
        No FAQs available right now. Please contact us with your question!
      </p>
    );
  }

  return (
    <div className="faq-accordion">
      {faqs.map((faq, index) => (
        <div
          key={faq.id ?? index}
          className={`faq-item ${activeIndex === index ? 'active' : ''}`}
        >
          <button
            type="button"
            className="faq-question"
            onClick={() => toggleAccordion(index)}
            aria-expanded={activeIndex === index}
          >
            <span>{faq.question}</span>
            <span className="faq-icon-wrap" aria-hidden="true">
              <ChevronDown size={18} />
            </span>
          </button>
          <div className="faq-answer">
            <p>{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
