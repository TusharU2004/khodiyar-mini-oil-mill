import Script from "next/script";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import InnerPageHero from "../components/i18n/InnerPageHero";
import Products from "../home/Products";
import PackFinder from "../home/PackFinder";
import TrustStrip from "../home/TrustStrip";
import ProductWhySection from "./ProductWhySection";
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
        <InnerPageHero
          eyebrowKey="productEyebrow"
          titleKey="productTitle"
          leadKey="productLead"
        />

        <TrustStrip />

        <Products showComparison={true} />
        <PackFinder />

        <ProductWhySection />
      </main>
      <Footer />
    </>
  );
};

export default ProductPage;
