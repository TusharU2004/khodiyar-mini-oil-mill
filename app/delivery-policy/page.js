import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import DeliveryPolicyContent from "./DeliveryPolicyContent";

export const metadata = {
  title: "Delivery, Purity & Replacement Policy",
  description:
    "Read Khodiyar Oil Mill's clear delivery policy for Rajkot & Gujarat, 100% purity promise, damaged-pack replacement terms, and wholesale 15Kg tin ordering details.",
  alternates: {
    canonical: "/delivery-policy",
  },
};

export default function DeliveryPolicyPage() {
  return (
    <>
      <Header />
      <main>
        <DeliveryPolicyContent />
      </main>
      <Footer />
    </>
  );
}
