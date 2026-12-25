import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ContactContent from "./ContactContent";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Khodiyar Oil Mill near Rajkot (Motavadala, Kalavad) for pure groundnut oil home delivery, 1L/5L orders, and wholesale 15Kg tins.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <ContactContent />
      </main>
      <Footer />
    </>
  );
}
