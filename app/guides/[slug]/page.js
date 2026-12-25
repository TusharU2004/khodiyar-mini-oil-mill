import { notFound } from "next/navigation";
import Script from "next/script";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Clock, MessageCircle, BookOpen } from "lucide-react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import { guidesData, getGuideBySlug } from "@/lib/guidesData";

const SITE_URL = "https://khodiyar-oil-mill.onrender.com";

export function generateStaticParams() {
  return guidesData.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found" };

  return {
    title: guide.title,
    description: guide.excerpt,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: guide.title,
      description: guide.excerpt,
      url: `${SITE_URL}/guides/${guide.slug}`,
      type: "article",
      images: [{ url: guide.image, width: 1200, height: 630, alt: guide.imageAlt }],
    },
  };
}

export default async function GuideArticlePage({ params }) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const related = guidesData.filter((g) => g.slug !== guide.slug).slice(0, 2);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.excerpt,
    image: `${SITE_URL}${guide.image}`,
    datePublished: guide.publishedAt,
    dateModified: guide.publishedAt,
    author: {
      "@type": "Organization",
      name: "Khodiyar Oil Mill",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "Khodiyar Oil Mill",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/global/logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}`,
  };

  return (
    <>
      <Script
        id={`article-schema-${guide.slug}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow on-dark">
              <BookOpen size={13} />
              {guide.category}
            </span>
            <h1>{guide.title}</h1>
            <p>{guide.excerpt}</p>
            <div className="guide-hero-meta">
              <span>
                <Clock size={14} /> {guide.readTime}
              </span>
              <span>·</span>
              <span>
                {new Date(guide.publishedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </section>

        <article className="guide-article-section">
          <div className="container guide-article-container">
            <Link href="/guides" className="guide-back-link">
              <ArrowLeft size={16} />
              Back to All Guides
            </Link>

            <div className="guide-cover-wrap">
              <Image
                src={guide.image}
                alt={guide.imageAlt}
                width={900}
                height={520}
                priority
                style={{ objectFit: "cover", width: "100%", height: "auto" }}
              />
            </div>

            <div className="guide-content">
              {guide.sections.map((section) => (
                <section key={section.heading} className="guide-content-block">
                  <h2>{section.heading}</h2>
                  {section.paragraphs?.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                  {section.bullets && (
                    <ul>
                      {section.bullets.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="faq-cta-card" style={{ maxWidth: "100%" }}>
              <div>
                <h3>Ready to Taste 100% Pure Singtel?</h3>
                <p>
                  Order fresh 1L, 5L, or 15Kg packs straight from Khodiyar Oil Mill
                  near Rajkot.
                </p>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                <a
                  href={`https://wa.me/917043169204?text=${encodeURIComponent(
                    `Hello Khodiyar Oil Mill! I just read "${guide.title}" and want to order pure groundnut oil.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold btn-sm"
                >
                  <MessageCircle size={16} />
                  Order on WhatsApp
                </a>
                <Link href="/groundnut-oil-rajkot" className="btn btn-outline-light btn-sm">
                  Rajkot Delivery
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="guide-related">
              <h3>More Helpful Guides</h3>
              <div className="guides-grid guides-grid-2">
                {related.map((item) => (
                  <Link
                    href={`/guides/${item.slug}`}
                    className="guide-related-card"
                    key={item.slug}
                  >
                    <span className="guide-meta-item">{item.category} · {item.readTime}</span>
                    <h4>{item.title}</h4>
                    <span className="guide-read-link">
                      Read Guide <ArrowRight size={14} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
