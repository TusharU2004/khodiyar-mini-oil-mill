import Script from "next/script";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./home/Hero";
import TrustStrip from "./home/TrustStrip";
import Features from "./home/Features";
import Video from "./home/Video";
import Products from "./home/Products";
import PackFinder from "./home/PackFinder";
import Testimonials from "./home/Testimonials";
import Map from "./home/Map";
import { getPublicReviews } from "@/lib/publicData";

export const dynamic = "force-dynamic";

const SITE_URL = "https://khodiyar-oil-mill.onrender.com";

export const metadata = {
  title: "Pure Groundnut Oil in Rajkot | Khodiyar Oil Mill",
  description:
    "Buy 100% pure groundnut oil made using traditional steam heating methods near Rajkot. Free home delivery in Rajkot, Kalavad & nearby areas.",
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const reviews = await getPublicReviews();

  const videoSchema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Inside Khodiyar Oil Mill — Pure Groundnut Oil Making Process Near Rajkot",
    description:
      "Take a 1-minute tour of Khodiyar Oil Mill in Motavadala, Kalavad (near Rajkot) to see how we craft 100% pure, chemical-free, traditionally steam-heated groundnut oil (singtel).",
    thumbnailUrl: [`${SITE_URL}/videos/mill-poster.jpg`],
    contentUrl: `${SITE_URL}/videos/mill-process.mp4`,
    uploadDate: "2026-12-23T08:30:00+05:30",
    duration: "PT1M1S",
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: "Khodiyar Oil Mill",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/global/logo.png`,
      },
    },
  };

  return (
    <>
      <Script
        id="mill-video-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoSchema),
        }}
      />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Features />
        <Video />
        <Products />
        <PackFinder />
        <Testimonials initialReviews={reviews} />
        <Map />
      </main>
      <Footer />
    </>
  );
}
