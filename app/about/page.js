import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import TrustStrip from "../home/TrustStrip";
import Image from "next/image";
import { Heart, Sprout } from "lucide-react";

export const metadata = {
  title: "About Khodiyar Oil Mill",
  description:
    "Learn about Khodiyar Oil Mill, a family-owned traditional oil mill in Motavadala, Kalavad near Rajkot producing pure groundnut oil.",
  alternates: {
    canonical: "/about",
  },
};

const team = [
  {
    img: "/about/f-1.png",
    name: "Pareshbhai Umretiya",
    role: "Founder",
    bio: "With decades of experience in traditional oil milling, Pareshbhai ensures every batch meets strict purity standards.",
  },
  {
    img: "/about/f-2.png",
    name: "Jayeshbhai Umretiya",
    role: "Founder",
    bio: "Jayeshbhai manages direct sourcing from local farmers, ensuring only premium quality groundnuts enter the mill.",
  },
  {
    img: "/about/f-3.png",
    name: "Tushar Umretiya",
    role: "Operations & Quality",
    bio: "Tushar oversees daily operations and maintains quality control by pairing modern management with traditional methods.",
  },
  {
    img: "/about/f-4.png",
    name: "Brijesh Umretiya",
    role: "Sales & Marketing",
    bio: "Brijesh focuses on customer relationships and spreading awareness about pure groundnut oil across Gujarat.",
  },
];

const AboutPage = () => {
  return (
    <>
      <Header />
      <main>
        <section className="page-hero">
          <div className="container">
            <span className="section-eyebrow on-dark">Our Family Heritage</span>
            <h1>About Khodiyar Oil Mill</h1>
            <p>
              A family-owned business rooted in the traditions of Gujarat,
              dedicated to bringing pure, chemical-free groundnut oil to homes
              across Rajkot, Kalavad, and beyond.
            </p>
          </div>
        </section>

        <TrustStrip />

        <section>
          <div className="container">
            <div className="about-story-grid">
              <div className="about-info-card">
                <div className="feature-icon-wrap" style={{ marginBottom: "1.1rem" }}>
                  <Sprout size={24} />
                </div>
                <h2>Our Story</h2>
                <p>
                  Khodiyar Oil Mill was born from a simple idea: to bring back
                  the authentic taste, aroma, and health benefits of
                  traditionally made groundnut oil. Based in Motavadala, Kalavad
                  (near Rajkot), we follow time-tested oil extraction methods with
                  zero chemical refining.
                </p>
              </div>

              <div className="about-info-card">
                <div className="feature-icon-wrap" style={{ marginBottom: "1.1rem" }}>
                  <Heart size={24} />
                </div>
                <h2>Our Mission</h2>
                <p>
                  Our mission is to deliver 100% pure and healthy groundnut oil
                  to every household. We support local farmers in Gujarat and
                  preserve traditional steam-heating techniques built on quality,
                  transparency, and long-term family trust.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="founders-section">
          <div className="container">
            <div className="section-header">
              <span className="section-eyebrow">People Behind the Purity</span>
              <h2>Meet Our Family Team</h2>
              <div className="section-divider"></div>
              <p className="section-lead">
                Every bottle is backed by generations of milling knowledge and
                personal care from our family to yours.
              </p>
            </div>

            <div className="founders-grid">
              {team.map((member) => (
                <article className="founder-card" key={member.name}>
                  <div className="founder-avatar-wrap">
                    <Image
                      src={member.img}
                      alt={`${member.name} - ${member.role} at Khodiyar Oil Mill`}
                      width={132}
                      height={132}
                    />
                  </div>
                  <h3>{member.name}</h3>
                  <span className="founder-role">{member.role}</span>
                  <p>{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
