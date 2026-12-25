import Script from "next/script";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Products from "../home/Products";
import PackFinder from "../home/PackFinder";
import TrustStrip from "../home/TrustStrip";
import { ShieldCheck, Truck, Flame } from "lucide-react";
import { getPublicReviews } from "@/lib/publicData";

export const dynamic = "force-dynamic";

const SITE_URL = "https://khodiyar-oil-mill.onrender.com";

export const metadata = {
  title: "Pure Groundnut Oil Products",
  description:
    "Buy 100% pure groundnut oil from Khodiyar Oil Mill near Rajkot. Available in 1L, 5L, and 15Kg packs with free home delivery in Rajkot.",
  alternates: {
    canonical: "/product",
  },
};

const ProductPage = async () => {
  const reviews = await getPublicReviews();
  const reviewCount = reviews.length;
  const avgRating =
    reviewCount > 0
      ? Number(
          (
            reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) /
            reviewCount
          ).toFixed(1)
        )
      : null;

  const productListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Khodiyar Oil Mill Pure Groundnut Oil Packs",
    itemListElement: [
      {
        name: "1 Liter Groundnut Oil Bottle",
        image: `${SITE_URL}/products/product-1l.webp`,
        description:
          "100% pure, traditionally steam-heated groundnut oil in a convenient 1L bottle for daily cooking.",
        sku: "KOM-1L",
      },
      {
        name: "5 Liter Groundnut Oil Can",
        image: `${SITE_URL}/products/product-5l.webp`,
        description:
          "Best-selling 5L family pack of chemical-free, unrefined groundnut oil with free delivery in Rajkot.",
        sku: "KOM-5L",
      },
      {
        name: "15 Kg Groundnut Oil Tin",
        image: `${SITE_URL}/products/product-15kg.webp`,
        description:
          "Bulk 15Kg sealed tin of pure groundnut oil ideal for large families, hotels, restaurants, and retailers.",
        sku: "KOM-15KG",
      },
    ].map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Product",
        name: item.name,
        image: item.image,
        description: item.description,
        sku: item.sku,
        brand: {
          "@type": "Brand",
          name: "Khodiyar Oil Mill",
        },
        url: `${SITE_URL}/product`,
        ...(avgRating && reviewCount > 0
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: avgRating,
                reviewCount,
                bestRating: 5,
                worstRating: 1,
              },
            }
          : {}),
      },
    })),
  };

  return (
    <>
      <Script
        id="products-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productListSchema),
        }}
      />

      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow on-dark">Fresh From Motavadala</span>
            <h1>Pure Groundnut Oil Products</h1>
            <p>
              Traditional steam-heated, unrefined groundnut oil packed fresh in
              1L bottles, 5L family cans, and 15Kg bulk tins with free home
              delivery in Rajkot and nearby areas.
            </p>
          </div>
        </section>

        <TrustStrip />

        <Products showComparison={true} />
        <PackFinder />

        <section className="product-info-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">Purity Guarantee</span>
              <h2>Why Choose Our Groundnut Oil?</h2>
              <div className="section-divider"></div>
            </div>

            <div className="product-info-grid">
              <div className="product-info-card">
                <div className="feature-icon-wrap" style={{ marginBottom: "1rem" }}>
                  <Flame size={22} />
                </div>
                <h3>Traditional Steam Extraction</h3>
                <p>
                  Gentle steam heating preserves natural nutrients, golden
                  colour, and authentic nutty aroma — never chemically refined.
                </p>
              </div>
              <div className="product-info-card">
                <div className="feature-icon-wrap" style={{ marginBottom: "1rem" }}>
                  <ShieldCheck size={22} />
                </div>
                <h3>Zero Chemicals or Additives</h3>
                <p>
                  Free from preservatives, artificial flavouring, or blending.
                  Safe and wholesome for daily frying, tadka, and family meals.
                </p>
              </div>
              <div className="product-info-card">
                <div className="feature-icon-wrap" style={{ marginBottom: "1rem" }}>
                  <Truck size={22} />
                </div>
                <h3>Home &amp; Wholesale Delivery</h3>
                <p>
                  Available in 1L, 5L, and 15Kg tins for homes, restaurants,
                  caterers, and retailers across Gujarat.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProductPage;
