'use client';

import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

const Map = () => {
  const { t } = useLanguage();

  return (
    <section className="map-section">
      <div className="container">
        <div className="map-split">
          <div className="map-info-card">
            <div>
              <span className="section-eyebrow on-dark">{t.map.eyebrow}</span>
              <h2>{t.map.title}</h2>
              <p>{t.map.desc}</p>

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
                      onClick={() => trackEvent("phone_click", { source: "map_card" })}
                    >
                      +91 70431 69204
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
            </div>

            <a
              href="https://maps.google.com/?q=Jay+Khodiyal+mini+oil+mill+Motavadala+Kalavad+Jamnagar"
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold"
              onClick={() => trackEvent("directions_click", { source: "map_card" })}
            >
              {t.map.btn}
              <ExternalLink size={16} />
            </a>
          </div>

          <div className="map-frame-wrap">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3596.0905966801265!2d70.47175625263951!3d22.2687925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3959d70b7ce9afa5%3A0x2a4dde261bf3268a!2sJay%20Khodiyal%20mini%20oil%20mill!5e1!3m2!1sen!2sin!4v1759837276372!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Khodiyar Oil Mill location in Motavadala Kalavad near Rajkot Gujarat"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Map;
