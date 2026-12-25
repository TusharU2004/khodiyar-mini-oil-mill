import { MapPin, Phone, Clock, Mail, MessageCircle } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Khodiyar Oil Mill near Rajkot (Motavadala, Kalavad) for pure groundnut oil home delivery, 1L/5L orders, and wholesale 15Kg tins.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow on-dark">Get In Touch</span>
            <h1>Contact Khodiyar Oil Mill</h1>
            <p>
              Questions about our groundnut oil, home delivery, or wholesale
              15Kg tin pricing? Reach out — our family team replies promptly.
            </p>
          </div>
        </section>

        <section className="contact-section">
          <div className="container">
            <div className="contact-grid">
              <aside className="contact-info-panel">
                <span className="section-eyebrow on-dark">Direct Contact</span>
                <h2>Visit or Call Our Mill</h2>
                <p>
                  We welcome home buyers, retail shops, restaurants, and bulk
                  partners across Rajkot and Gujarat.
                </p>

                <div className="map-details-list">
                  <div className="map-detail-item">
                    <div className="map-detail-icon">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <strong>Address</strong>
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
                      <strong>Phone</strong>
                      <a href="tel:+917043169204">+91 70431 69204</a>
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
                      <strong>Hours</strong>
                      <span>11:00 AM – 5:00 PM</span>
                    </div>
                  </div>
                </div>

                <a
                  href="https://wa.me/917043169204?text=Hello%20Khodiyar%20Oil%20Mill!%20I%20would%20like%20to%20inquire%20about%20groundnut%20oil."
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold"
                  style={{ width: "100%" }}
                >
                  <MessageCircle size={17} />
                  Chat on WhatsApp
                </a>
              </aside>

              <div className="contact-form-card">
                <h2>Send Us a Message</h2>
                <p style={{ marginBottom: "1.75rem", fontSize: "0.94rem" }}>
                  Fill out the form below and we will get back to you as soon as
                  possible.
                </p>

                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
