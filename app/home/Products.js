"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Check, MessageCircle, Phone, X, Truck } from "lucide-react";
import { useLanguage } from "../components/i18n/LanguageProvider";
import { trackEvent } from "@/lib/analytics";

const productData = [
  {
    id: "1l",
    img: "/products/product-1l.webp",
    name: "1 Liter Groundnut Oil Bottle",
    shortName: "1 Litre Bottle",
    sizeLabel: "Trial & Daily Pack",
    badge: "Starter Pack",
    featured: false,
    desc: "Ideal for small families, couples, and first-time buyers.",
    details:
      "Pure groundnut oil in a convenient 1L bottle — traditionally steam heated, chemical-free, and freshly packed.",
    bestFor: "1–2 people / trying our purity",
    duration: "~2 weeks",
    savingsNote: "Standard rate",
    specs: [
      "100% pure single-origin groundnut oil",
      "Easy-pour leak-proof bottle",
      "Rich aroma for daily tadka & cooking",
    ],
  },
  {
    id: "5l",
    img: "/products/product-5l.webp",
    name: "5 Liter Groundnut Oil Can",
    shortName: "5 Litre Can",
    sizeLabel: "Family Pack",
    badge: "Most Popular",
    featured: true,
    desc: "Best seller for Gujarat homes and monthly kitchen needs.",
    details:
      "Our flagship 5L pack delivers authentic taste, natural nutrition, and great monthly value for families.",
    bestFor: "3–5 family members",
    duration: "~1 month",
    savingsNote: "Better value per litre",
    specs: [
      "Sturdy food-grade carry handle can",
      "Ideal for frying, farsan & daily meals",
      "Free home delivery in Rajkot",
    ],
  },
  {
    id: "15kg",
    img: "/products/product-15kg.webp",
    name: "15 Kg Groundnut Oil Tin",
    shortName: "15 Kg Tin",
    sizeLabel: "Bulk & Commercial Pack",
    badge: "Best Value",
    featured: false,
    desc: "Economical choice for large families, hotels, restaurants & shops.",
    details:
      "Sealed 15 kg tin packed fresh from the mill — trusted by caterers, sweet shops, and bulk buyers.",
    bestFor: "Joint families, hotels & retailers",
    duration: "2–3 months",
    savingsNote: "Maximum wholesale savings",
    specs: [
      "Tamper-evident sealed metal tin",
      "Consistent quality for high-heat frying",
      "Wholesale & bulk pricing available",
    ],
  },
];

const Products = ({ showComparison = true }) => {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [city, setCity] = useState("");

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && closeModal();
    if (isOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const openModal = (product) => {
    setActiveProduct(product);
    setQuantity(1);
    setCity("");
    setIsOpen(true);
    trackEvent("order_modal_open", { product: product.shortName });
  };

  const closeModal = () => {
    setIsOpen(false);
    setActiveProduct(null);
  };

  const buildWhatsAppLink = () => {
    const parts = [
      `Hello Khodiyar Oil Mill!`,
      `I would like to order: ${quantity} × ${activeProduct?.name}.`,
    ];
    if (city.trim()) {
      parts.push(`Delivery area/city: ${city.trim()}.`);
    }
    parts.push("Please share the latest price and delivery time.");
    return `https://wa.me/917043169204?text=${encodeURIComponent(parts.join(" "))}`;
  };

  return (
    <section className="products-section" id="products">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">{t.products.eyebrow}</span>
          <h2>{t.products.title}</h2>
          <div className="section-divider"></div>
          <p className="section-lead">{t.products.lead}</p>
        </div>

        <div className="product-grid">
          {productData.map((product) => (
            <article
              className={`product-card ${product.featured ? "featured" : ""}`}
              key={product.id}
            >
              <span className="product-badge">{product.badge}</span>

              <div className="product-image-container">
                <Image
                  src={product.img}
                  alt={`${product.name} from Khodiyar Oil Mill`}
                  width={230}
                  height={230}
                  style={{ objectFit: "contain" }}
                />
              </div>

              <span className="product-size-tag">{product.sizeLabel}</span>
              <h3>{product.name}</h3>
              <p className="product-subtitle">{product.desc}</p>
              <p className="product-details">{product.details}</p>

              <ul className="product-specs">
                {product.specs.map((spec) => (
                  <li key={spec}>
                    <Check size={16} />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>

              <div className="product-card-footer">
                <button
                  type="button"
                  onClick={() => openModal(product)}
                  className={`btn product-btn ${product.featured ? "btn-gold" : ""}`}
                  aria-haspopup="dialog"
                  aria-controls="payment-modal"
                >
                  <MessageCircle size={17} />
                  {t.products.orderWa}
                </button>
              </div>
            </article>
          ))}
        </div>

        {showComparison && (
          <div className="pack-compare">
            <div className="pack-compare-header">
              <h3>{t.products.compareTitle}</h3>
              <span>{t.products.compareSub}</span>
            </div>
            <div className="pack-table-wrap">
              <table className="pack-table">
                <thead>
                  <tr>
                    <th>{t.products.thPack}</th>
                    <th>{t.products.thBest}</th>
                    <th>{t.products.thUsage}</th>
                    <th>{t.products.thValue}</th>
                    <th>{t.products.thAction}</th>
                  </tr>
                </thead>
                <tbody>
                  {productData.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <strong>{product.shortName}</strong>
                      </td>
                      <td>{product.bestFor}</td>
                      <td>{product.duration}</td>
                      <td>
                        <span className="pack-highlight">{product.savingsNote}</span>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => openModal(product)}
                          className="btn btn-sm btn-outline"
                        >
                          {t.products.orderBtn}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {isOpen && activeProduct && (
        <div
          className="km-modal-overlay"
          role="dialog"
          aria-modal="true"
          id="payment-modal"
          aria-labelledby="order-modal-title"
        >
          <div className="km-modal-backdrop" onClick={closeModal} />

          <div className="km-modal">
            <div className="km-modal-header">
              <div>
                <div className="km-modal-eyebrow">Quick WhatsApp Order</div>
                <h3 id="order-modal-title">{activeProduct.name}</h3>
              </div>
              <button
                type="button"
                className="km-modal-close"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="km-modal-body">
              <div className="km-modal-product-row">
                <Image
                  src={activeProduct.img}
                  alt={activeProduct.name}
                  width={64}
                  height={64}
                />
                <div>
                  <strong style={{ color: "var(--primary)", display: "block" }}>
                    {activeProduct.shortName}
                  </strong>
                  <span style={{ fontSize: "0.82rem", color: "var(--ink-muted)" }}>
                    {activeProduct.sizeLabel} · {activeProduct.bestFor}
                  </span>
                </div>
              </div>

              <div className="km-qty-row">
                <label htmlFor="order-qty">Select Quantity</label>
                <div className="km-qty-controls" id="order-qty">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <input
                type="text"
                className="km-modal-city"
                placeholder="Your City / Area (optional, e.g. Rajkot, Kalavad)"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />

              <p className="km-modal-note">
                <Truck size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>
                  Online payments are currently via call/WhatsApp confirmation.
                  We&apos;ll reply with today&apos;s fresh-batch rate &amp; delivery
                  time.
                </span>
              </p>
            </div>

            <div className="km-modal-actions">
              <a
                href="tel:+917043169204"
                className="btn btn-outline btn-sm"
                onClick={() => {
                  trackEvent("phone_click", {
                    source: "order_modal",
                    product: activeProduct.shortName,
                  });
                  closeModal();
                }}
              >
                <Phone size={16} />
                Call Instead
              </a>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold btn-sm"
                onClick={() => {
                  trackEvent("whatsapp_click", {
                    source: "order_modal",
                    product: activeProduct.shortName,
                    quantity,
                  });
                  closeModal();
                }}
              >
                <MessageCircle size={16} />
                Send Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Products;
