import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import AboutContent from "./AboutContent";

export const metadata = {
  title: "About Khodiyar Oil Mill",
  description:
    "Learn about Khodiyar Oil Mill, a family-owned traditional oil mill in Motavadala, Kalavad near Rajkot producing pure groundnut oil.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
