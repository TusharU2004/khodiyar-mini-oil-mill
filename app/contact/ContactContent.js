'use client';

import { MapPin, Phone, Clock, Mail, MessageCircle } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";
import ContactForm from "./ContactForm";

export default function ContactContent() {
  const { t } = useLanguage();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-eyebrow on-dark">{t.inner.contactEyebrow}</span>
          <h1>{t.inner.contactTitle}</h1>
          <p>{t.inner.contactLead}</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            <aside className="contact-info-panel">
              <span className="section-eyebrow on-dark">{t.inner.contactPanelEyebrow}</span>
              <h2>{t.inner.contactPanelTitle}</h2>
              <p>{t.inner.contactPanelDesc}</p>

              <div className="map-details-list">
                <div className="map-detail-item">
                  <div className="map-detail-icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <strong>{t.map.addrLabel}</strong>
                    <span>
                      Khodiyar Oil Mill, Motavadala, Kalavad (Near Rajkot),
                      Jamnagar Dist., Gujarat – 361162
                    </span>
                  </div>
                </div>

                <div className="map-detail-item">
                  <div className="map-detail-icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <strong>{t.map.phoneLabel}</strong>
                    <a
                      href="tel:+917043169204"
                      onClick={() => trackEvent("phone_click", { source: "contact_page" })}
                    >
                      +91 70431 69204
                    </a>
                  </div>
                </div>

                <div className="map-detail-item">
                  <div className="map-detail-icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <strong>Email</strong>
                    <a href="mailto:khodiyaroilmill@outlook.com">
                      khodiyaroilmill@outlook.com
                    </a>
                  </div>
                </div>

                <div className="map-detail-item">
                  <div className="map-detail-icon">
                    <Clock size={18} />
                  </div>
                  <div>
                    <strong>{t.map.hoursLabel}</strong>
                    <span>{t.map.hoursVal}</span>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/917043169204?text=Hello%20Khodiyar%20Oil%20Mill!%20I%20would%20like%20to%20inquire%20about%20groundnut%20oil."
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold"
                style={{ width: "100%" }}
                onClick={() => trackEvent("whatsapp_click", { source: "contact_page" })}
              >
                <MessageCircle size={17} />
                {t.inner.contactWaBtn}
              </a>
            </aside>

            <div className="contact-form-card">
              <h2>{t.inner.contactFormTitle}</h2>
              <p style={{ marginBottom: "1.75rem", fontSize: "0.94rem" }}>
                {t.inner.contactFormSub}
              </p>

              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
