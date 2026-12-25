import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ProcessContent from "./ProcessContent";

export const metadata = {
  title: "Our Groundnut Oil Making Process",
  description:
    "Learn how Khodiyar Oil Mill near Rajkot produces 100% pure groundnut oil using traditional steam heating and chemical-free methods.",
  alternates: {
    canonical: "/process",
  },
};

export default function ProcessPage() {
  return (
    <>
      <Header />
      <main>
        <ProcessContent />
      </main>
      <Footer />
    </>
  );
}
