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

  return (
    <>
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
