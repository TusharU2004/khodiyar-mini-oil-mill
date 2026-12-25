import Link from "next/link";
import Image from "next/image";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { guidesData } from "@/lib/guidesData";

export const metadata = {
  title: "Groundnut Oil Purity & Cooking Guides",
  description:
    "Practical guides on testing pure groundnut oil (singtel) at home, steam-heated vs cold-pressed extraction, and healthy Gujarati cooking tips from Khodiyar Oil Mill near Rajkot.",
  alternates: {
    canonical: "/guides",
  },
};

export default function GuidesPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow on-dark">
              <BookOpen size={13} />
              Knowledge Hub
            </span>
            <h1>Groundnut Oil Purity &amp; Cooking Guides</h1>
            <p>
              Honest, practical guides from our oil mill near Rajkot to help
              your family choose purer, healthier singtel every day.
            </p>
          </div>
        </section>

        <section className="guides-section">
          <div className="container">
            <div className="guides-grid">
              {guidesData.map((guide) => (
                <article className="guide-card" key={guide.slug}>
                  <Link href={`/guides/${guide.slug}`} className="guide-card-image">
                    <Image
                      src={guide.image}
                      alt={guide.imageAlt}
                      width={520}
                      height={340}
                      style={{ objectFit: "cover", width: "100%", height: "100%" }}
                    />
                    <span className="guide-category-badge">{guide.category}</span>
                  </Link>

                  <div className="guide-card-body">
                    <div className="guide-meta">
                      <span className="guide-meta-item">
                        <Clock size={14} />
                        {guide.readTime}
                      </span>
                      <span>
                        {new Date(guide.publishedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    <h2>
                      <Link href={`/guides/${guide.slug}`}>{guide.title}</Link>
                    </h2>
                    <p>{guide.excerpt}</p>

                    <Link href={`/guides/${guide.slug}`} className="guide-read-link">
                      Read Full Guide
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
