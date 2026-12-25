import Script from "next/script";
import Link from "next/link";
import {
  MapPin,
  Truck,
  ShieldCheck,
  Flame,
  Phone,
  MessageCircle,
  ArrowRight,
  Check,
} from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import TrustStrip from "../home/TrustStrip";
import Products from "../home/Products";
import Testimonials from "../home/Testimonials";
import Map from "../home/Map";
import FaqAccordion from "../faq/FaqAccordion";
import { getPublicReviews } from "@/lib/publicData";

export const dynamic = "force-dynamic";

const SITE_URL = "https://khodiyar-oil-mill.onrender.com";

export const metadata = {
  title: "Pure Groundnut Oil in Rajkot — Free Home Delivery",
  description:
    "Order 100% pure, chemical-free steam-heated groundnut oil (Singtel) in Rajkot directly from Khodiyar Oil Mill. 1L, 5L & 15Kg packs with free delivery across Rajkot.",
  alternates: {
    canonical: "/groundnut-oil-rajkot",
  },
  openGraph: {
    title: "Pure Groundnut Oil in Rajkot | Khodiyar Oil Mill",
    description:
      "Farm-fresh, traditional steam-heated groundnut oil delivered straight from our mill near Rajkot. Order 1L, 5L, and 15Kg tins on WhatsApp.",
    url: `${SITE_URL}/groundnut-oil-rajkot`,
    type: "website",
  },
};

const rajkotAreas = [
  "Kalavad Road",
  "University Road",
  "Raiya Road",
  "150 Feet Ring Road",
  "Mavdi",
  "Yagnik Road",
  "Gondal Road",
  "Nana Mava",
  "Amin Marg",
  "Sadhu Vasvani Road",
  "Bhaktinagar",
  "Kalavad Town",
];

const rajkotFaqs = [
  {
    id: "rk-1",
    question: "Do you offer home delivery of pure groundnut oil in Rajkot?",
    answer:
      "Yes! We provide direct home delivery across Rajkot city including Kalavad Road, 150 Feet Ring Road, Raiya Road, Mavdi, Nana Mava, University Road, and nearby areas. Message us on WhatsApp with your pack size and area for today's delivery schedule.",
  },
  {
    id: "rk-2",
    question: "How far is Khodiyar Oil Mill from Rajkot?",
    answer:
      "Our traditional oil mill is located in Motavadala, Kalavad — just a short drive from Rajkot on the Kalavad–Rajkot route. That means you get freshly pressed, single-origin groundnut oil straight from the mill without middlemen.",
  },
  {
    id: "rk-3",
    question: "Which groundnut oil pack sizes can I order in Rajkot?",
    answer:
      "We offer 1 Litre bottles (great for trying our purity), 5 Litre family cans (our best seller for monthly home cooking), and 15 Kg sealed tins for joint families, hotels, restaurants, sweet shops, and bulk buyers.",
  },
  {
    id: "rk-4",
    question: "Is your Rajkot groundnut oil (singtel) unrefined and chemical-free?",
    answer:
      "Yes. Our groundnut oil is extracted using a traditional steam-heating method and naturally filtered through cotton cloth. We never use chemical solvents, preservatives, artificial aroma, or oil blending.",
  },
  {
    id: "rk-5",
    question: "Do you supply wholesale 15Kg groundnut oil tins to Rajkot businesses?",
    answer:
      "Yes! We supply bulk 15Kg tins directly to restaurants, caterers, farsan makers, and grocery retailers across Rajkot and Saurashtra. Call +91 70431 69204 or message us on WhatsApp for wholesale rates.",
  },
];

export default async function GroundnutOilRajkotPage() {
  const reviews = await getPublicReviews();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: rajkotFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <Script
        id="rajkot-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow on-dark">
              <MapPin size={13} />
              Direct Mill Delivery · Rajkot &amp; Kalavad
            </span>
            <h1>Pure Groundnut Oil in Rajkot</h1>
            <p>
              Get 100% pure, unrefined, traditional steam-heated groundnut oil
              (Singtel) delivered fresh to your doorstep across Rajkot directly
              from our family mill in Motavadala, Kalavad.
            </p>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "0.9rem",
                marginTop: "1.75rem",
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://wa.me/917043169204?text=Hello%20Khodiyar%20Oil%20Mill!%20I%20want%20to%20order%20pure%20groundnut%20oil%20in%20Rajkot."
                target="_blank"
                rel="noreferrer"
                className="btn btn-gold"
              >
                <MessageCircle size={17} />
                Order for Rajkot Delivery
              </a>
              <a href="tel:+917043169204" className="btn btn-outline-light">
                <Phone size={16} />
                Call +91 70431 69204
              </a>
            </div>
          </div>
        </section>

        <TrustStrip />

        {/* Why Rajkot Families Choose Us */}
        <section className="product-info-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Direct From Saurashtra Farms</span>
              <h2>Why Rajkot Kitchens Trust Khodiyar Oil Mill</h2>
              <div className="section-divider"></div>
              <p className="section-lead">
                Skip factory-refined blended oils. Our mill produces small,
                fresh batches from selected Gujarat groundnuts with honest
                pricing and zero middlemen.
              </p>
            </div>

            <div className="product-info-grid">
              <div className="product-info-card">
                <div className="feature-icon-wrap" style={{ marginBottom: "1rem" }}>
                  <Flame size={22} />
                </div>
                <h3>Authentic Steam-Heated Taste</h3>
                <p>
                  Gentle steam extraction keeps the natural aroma, nutrients,
                  and rich golden colour that Rajkot families love in daily
                  cooking and farsan.
                </p>
              </div>
              <div className="product-info-card">
                <div className="feature-icon-wrap" style={{ marginBottom: "1rem" }}>
                  <ShieldCheck size={22} />
                </div>
                <h3>100% Pure, Zero Chemicals</h3>
                <p>
                  No chemical refining, no hexane, no preservatives, and no
                  palm oil mixing — just clean cotton-filtered groundnut oil.
                </p>
              </div>
              <div className="product-info-card">
                <div className="feature-icon-wrap" style={{ marginBottom: "1rem" }}>
                  <Truck size={22} />
                </div>
                <h3>Fast Delivery Across Rajkot</h3>
                <p>
                  Because our mill is located right near Rajkot in Motavadala,
                  Kalavad, we dispatch fresh 1L, 5L, and 15Kg packs straight to
                  homes and businesses.
                </p>
              </div>
            </div>
          </div>
        </section>

        <Products showComparison={true} />

        {/* Areas Served in Rajkot */}
        <section style={{ background: "var(--bg-cream)" }}>
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Rajkot Coverage</span>
              <h2>Areas We Deliver Across Rajkot</h2>
              <div className="section-divider"></div>
              <p className="section-lead">
                Ordering from another society or nearby town? Message us on
                WhatsApp with your pincode to confirm delivery.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: "0.85rem",
                maxWidth: 960,
                margin: "0 auto",
              }}
            >
              {rajkotAreas.map((area) => (
                <div
                  key={area}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.55rem",
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "0.85rem 1.05rem",
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    color: "var(--primary)",
                  }}
                >
                  <Check size={16} style={{ color: "var(--gold-deep)", flexShrink: 0 }} />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Testimonials initialReviews={reviews} />

        {/* Rajkot FAQs */}
        <section className="faq-section" style={{ background: "var(--bg-cream)" }}>
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Rajkot Delivery FAQs</span>
              <h2>Common Questions From Rajkot Buyers</h2>
              <div className="section-divider"></div>
            </div>

            <FaqAccordion faqs={rajkotFaqs} />

            <div className="faq-cta-card">
              <div>
                <h3>Need Bulk 15Kg Tins in Rajkot?</h3>
                <p>
                  Special wholesale pricing for hotels, caterers, sweet shops,
                  and housing societies.
                </p>
              </div>
              <Link href="/contact" className="btn btn-gold btn-sm">
                Request Wholesale Rate
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <Map />
      </main>
      <Footer />
    </>
  );
}
