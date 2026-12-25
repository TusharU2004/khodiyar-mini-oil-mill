'use client';

import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Clock, Mail, MessageCircle, Instagram, Facebook } from "lucide-react";
import NavLinks from "./NavLinks";
import FloatingWhatsApp from "./FloatingWhatsApp";
import { useLanguage } from "../i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <>
      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-col">
            <Link href="/" className="footer-logo-wrap">
              <Image
                src="/global/logo.png"
                alt="Khodiyar Oil Mill – Pure Groundnut Oil in Rajkot"
                width={56}
                height={44}
                style={{ objectFit: "contain" }}
              />
              <div>
                <div className="footer-brand-name">Khodiyar Oil Mill</div>
                <div className="footer-brand-sub">{t.brandTag}</div>
              </div>
            </Link>
            <p>{t.footer.about}</p>
          </div>

          <div className="footer-col">
            <h4>{t.footer.quickLinks}</h4>
            <ul className="nav-footer">
              <NavLinks color="light" />
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.ourPacks}</h4>
            <ul className="nav-footer">
              <li>
                <Link href="/product" className="nav-link nav-link-light">
                  {t.hero.p1Title}
                </Link>
              </li>
              <li>
                <Link href="/product" className="nav-link nav-link-light">
                  {t.hero.p2Title}
                </Link>
              </li>
              <li>
                <Link href="/product" className="nav-link nav-link-light">
                  {t.hero.p3Title}
                </Link>
              </li>
              <li>
                <Link href="/groundnut-oil-rajkot" className="nav-link nav-link-light">
                  {t.footer.rajkotLink}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="nav-link nav-link-light">
                  {t.footer.wholesale}
                </Link>
              </li>
              <li>
                <Link href="/delivery-policy" className="nav-link nav-link-light">
                  {t.footer.deliveryPolicy}
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t.footer.visitContact}</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <MapPin size={16} />
                <span>
                  Motavadala, Kalavad (Near Rajkot),<br />
                  Jamnagar Dist., Gujarat – 361162
                </span>
              </div>
              <div className="footer-contact-item">
                <Phone size={16} />
                <a
                  href="tel:+917043169204"
                  onClick={() => trackEvent("phone_click", { source: "footer" })}
                >
                  +91 70431 69204
                </a>
              </div>
              <div className="footer-contact-item">
                <Clock size={16} />
                <span>11:00 AM – 5:00 PM</span>
              </div>
              <div className="footer-contact-item">
                <Mail size={16} />
                <a href="mailto:khodiyaroilmill@outlook.com">
                  khodiyaroilmill@outlook.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <p>
              © {new Date().getFullYear()} Khodiyar Oil Mill · Near Rajkot,
              Gujarat. All Rights Reserved.
            </p>

            <div className="social-icons">
              <a
                href="https://wa.me/917043169204"
                aria-label="WhatsApp Khodiyar Oil Mill"
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent("whatsapp_click", { source: "footer_social" })}
              >
                <MessageCircle size={18} />
              </a>
              <a
                href="https://www.facebook.com/"
                aria-label="Facebook"
                target="_blank"
                rel="noreferrer"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://www.instagram.com/"
                aria-label="Instagram"
                target="_blank"
                rel="noreferrer"
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </>
  );
};

export default Footer;
