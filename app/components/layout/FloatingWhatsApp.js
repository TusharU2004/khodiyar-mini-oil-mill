"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "../i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_URL =
  "https://wa.me/917043169204?text=" +
  encodeURIComponent(
    "Hello Khodiyar Oil Mill! I would like to order pure groundnut oil."
  );

export default function FloatingWhatsApp() {
  const { t } = useLanguage();

  return (
    <>
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp"
        aria-label="Order pure groundnut oil on WhatsApp"
        onClick={() => trackEvent("whatsapp_click", { source: "floating_button" })}
      >
        <MessageCircle size={20} />
        <span>{t.footer.waFloat}</span>
      </a>

      <div className="mobile-sticky-cta" role="region" aria-label="Quick order actions">
        <a
          href="tel:+917043169204"
          className="mobile-sticky-btn mobile-sticky-call"
          onClick={() => trackEvent("phone_click", { source: "mobile_sticky" })}
        >
          <Phone size={16} />
          <span>{t.footer.callMill}</span>
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="mobile-sticky-btn mobile-sticky-wa"
          onClick={() => trackEvent("whatsapp_click", { source: "mobile_sticky" })}
        >
          <MessageCircle size={16} />
          <span>{t.footer.waFloat}</span>
        </a>
      </div>
    </>
  );
}
