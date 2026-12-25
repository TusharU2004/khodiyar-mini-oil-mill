'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Truck, Clock, MessageCircle, Globe } from 'lucide-react';
import NavLinks from './NavLinks';
import { useLanguage } from '../i18n/LanguageProvider';
import { trackEvent } from '@/lib/analytics';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, toggleLang, t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <span className="announcement-item">
            <Truck size={14} />
            {t.announcement}
          </span>
          <div className="announcement-item announcement-hide-mobile">
            <Clock size={14} />
            <span>11:00 AM – 5:00 PM</span>
            <span style={{ opacity: 0.4 }}>|</span>
            <Phone size={14} />
            <a
              href="tel:+917043169204"
              onClick={() => trackEvent('phone_click', { source: 'announcement_bar' })}
            >
              +91 70431 69204
            </a>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <nav className="navbar">
            <Link href="/" className="nav-logo" onClick={() => setIsOpen(false)}>
              <Image
                src="/global/logo.png"
                alt="Khodiyar Oil Mill Logo"
                width={58}
                height={44}
                style={{ objectFit: 'contain' }}
              />
              <span className="nav-logo-text">
                <span className="nav-logo-name">Khodiyar Oil Mill</span>
                <span className="nav-logo-tag">{t.brandTag}</span>
              </span>
            </Link>

            <ul
              className={isOpen ? 'nav-menu active' : 'nav-menu'}
              onClick={() => setIsOpen(false)}
            >
              <NavLinks color="dark" />
            </ul>

            <div className="nav-actions">
              <button
                type="button"
                className="lang-toggle-btn"
                onClick={() => {
                  toggleLang();
                  trackEvent('language_toggle', { to: lang === 'en' ? 'gu' : 'en' });
                }}
                aria-label="Switch language between English and Gujarati"
                title="Switch between English and Gujarati"
              >
                <Globe size={15} />
                <span>{lang === 'en' ? 'ગુજરાતી' : 'English'}</span>
              </button>

              <a
                href="https://wa.me/917043169204?text=Hello%20Khodiyar%20Oil%20Mill!%20I%20would%20like%20to%20order%20pure%20groundnut%20oil."
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold btn-sm nav-cta-desktop"
                onClick={() => trackEvent('whatsapp_click', { source: 'header' })}
              >
                <MessageCircle size={16} />
                {t.orderNow}
              </a>

              <button
                type="button"
                className={isOpen ? 'hamburger active' : 'hamburger'}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={isOpen}
              >
                <span className="bar"></span>
                <span className="bar"></span>
                <span className="bar"></span>
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
