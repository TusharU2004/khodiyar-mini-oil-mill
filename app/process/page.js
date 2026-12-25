import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = {
  title: "Our Groundnut Oil Making Process",
  description:
    "Learn how Khodiyar Oil Mill near Rajkot produces 100% pure groundnut oil using traditional steam heating and chemical-free methods.",
  alternates: {
    canonical: "/process",
  },
};

const processSteps = [
  {
    step: 1,
    title: "Sourcing Quality Groundnuts",
    description:
      "Our process begins at the source. We buy only premium quality groundnuts directly from trusted local farmers in Gujarat.",
    imgSrc: "/process/step-1.webp",
    imgAlt: "Local farmers supplying quality groundnuts in Gujarat",
  },
  {
    step: 2,
    title: "Cleaning the Groundnuts",
    description:
      "The sourced groundnuts are thoroughly cleaned to remove dust and impurities, ensuring only the best seeds move forward.",
    imgSrc: "/process/step-2.webp",
    imgAlt: "Cleaned groundnuts prepared for oil extraction",
  },
  {
    step: 3,
    title: "Traditional Steam Extraction",
    description:
      "We use a traditional steam heating method to gently extract oil without chemicals or excessive heat, preserving nutrition and aroma.",
    imgSrc: "/process/step-3.webp",
    imgAlt: "Traditional steam heating process for groundnut oil extraction",
  },
  {
    step: 4,
    title: "Cotton Cloth Filtering",
    description:
      "The extracted oil is filtered through clean cotton cloth to remove solid particles naturally.",
    imgSrc: "/process/step-4.webp",
    imgAlt: "Groundnut oil filtered through cotton cloth",
  },
  {
    step: 5,
    title: "Final Filtration",
    description:
      "A final filtration step ensures crystal-clear, pure groundnut oil with consistent quality in every batch.",
    imgSrc: "/process/step-5.webp",
    imgAlt: "Pure and clear groundnut oil after final filtration",
  },
  {
    step: 6,
    title: "Hygienic Packaging",
    description:
      "The oil is hygienically packed in 1L bottles, 5L cans, and 15Kg tins, ready for delivery across Rajkot and nearby areas.",
    imgSrc: "/process/step-6.webp",
    imgAlt: "Hygienic packaging of groundnut oil at Khodiyar Oil Mill",
  },
];

const ProcessPage = () => {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow on-dark">Farm-to-Bottle Craft</span>
            <h1>Our Traditional Oil-Making Process</h1>
            <p>
              From local Saurashtra farms to your family kitchen, Khodiyar Oil
              Mill guarantees purity, hygiene, and honest craft at every step.
            </p>
          </div>
        </section>

        <section className="process-section">
          <div className="container">
            <div className="process-steps">
              {processSteps.map((item) => (
                <article className="process-step-card" key={item.step}>
                  <div className="step-image">
                    <Image
                      src={item.imgSrc}
                      alt={item.imgAlt}
                      width={520}
                      height={390}
                    />
                  </div>

                  <div className="step-text">
                    <span className="step-badge">Step 0{item.step} of 06</span>
                    <h2>{item.title}</h2>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="faq-cta-card" style={{ maxWidth: 1040 }}>
              <div>
                <h3>Taste the Purity Yourself</h3>
                <p>Order freshly milled 1L, 5L, or 15Kg packs directly from our mill.</p>
              </div>
              <Link href="/product" className="btn btn-gold">
                Explore Oil Packs
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default ProcessPage;
