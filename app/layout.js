import Script from "next/script";
import { Montserrat, Playfair_Display, Noto_Sans_Gujarati } from "next/font/google";
import { LanguageProvider } from "./components/i18n/LanguageProvider";
import "./globals.css";

const SITE_URL = "https://khodiyar-oil-mill.onrender.com";

// Fonts
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const gujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gujarati",
  display: "swap",
});

// SEO Metadata
export const metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Pure Groundnut Oil in Rajkot | Khodiyar Oil Mill",
    template: "%s | Khodiyar Oil Mill",
  },

  description:
    "Buy 100% pure groundnut oil made using traditional steam heating methods near Rajkot. Free home delivery across Rajkot, Kalavad, Jamnagar, Gujarat, and major cities in India.",

  alternates: {
    canonical: "/",
  },

  keywords: [
    // Brand Keywords
    "Khodiyar Oil Mill",
    "Khodiyar Oil Mill Rajkot",
    "Khodiyar Mini Oil Mill",
    "Khodiyar Groundnut Oil",
    "Khodiyar Peanut Oil",

    // Core Product Keywords
    "pure groundnut oil",
    "pure peanut oil",
    "traditional groundnut oil",
    "natural groundnut oil",
    "chemical free groundnut oil",
    "unrefined groundnut oil",
    "desi groundnut oil",
    "indian groundnut oil",
    "shuddh singtel Rajkot",

    // Manufacturer / Mill
    "groundnut oil manufacturer",
    "groundnut oil manufacturer in India",
    "groundnut oil mill",
    "traditional oil mill in India",
    "oil mill in Rajkot",
    "oil mill near Rajkot",
    "oil mill in Gujarat",
    "peanut oil manufacturer India",

    // Buy / Delivery
    "buy groundnut oil online India",
    "groundnut oil home delivery",
    "pure groundnut oil delivery Rajkot",
    "order groundnut oil online",
    "bulk groundnut oil supplier",
    "wholesale groundnut oil Rajkot",

    // Health & Cooking
    "healthy cooking oil India",
    "best oil for cooking",
    "groundnut oil for daily cooking",
    "groundnut oil for frying",
    "traditional cooking oil India",

    // Traditional / Process
    "traditional steam heated groundnut oil",
    "village oil mill groundnut oil",
    "farm fresh groundnut oil",

    // Local + India Coverage
    "groundnut oil Rajkot",
    "pure groundnut oil Rajkot",
    "groundnut oil Gujarat",
    "groundnut oil Jamnagar",
    "groundnut oil Kalavad",
    "groundnut oil Ahmedabad",
    "groundnut oil Gandhinagar",
    "groundnut oil Surat",
    "groundnut oil India",
    "pure groundnut oil India",

    // Near Me
    "groundnut oil near me",
    "oil mill near me",
    "pure groundnut oil near me",

    // Packaging
    "1 litre groundnut oil",
    "5 litre groundnut oil",
    "15 kg groundnut oil tin",
  ],

  icons: {
    icon: "/icon.png",
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },

  verification: {
    google: "TA_A2hccp1wqsocFVT703LExXZzPKE43_3luPEejEwM",
  },

  openGraph: {
    title: "Pure Groundnut Oil in Rajkot | Khodiyar Oil Mill",
    description:
      "100% pure groundnut oil made using traditional steam heating methods near Rajkot. Free home delivery in Rajkot & major cities.",
    url: SITE_URL,
    siteName: "Khodiyar Oil Mill",
    locale: "en_IN",
    images: [
      {
        url: "/global/hero-image.png",
        width: 1200,
        height: 630,
        alt: "Khodiyar Oil Mill – Pure Groundnut Oil in Rajkot",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Pure Groundnut Oil in Rajkot | Khodiyar Oil Mill",
    description:
      "100% pure, chemical-free groundnut oil made using traditional steam heating near Rajkot. Free delivery available.",
    images: ["/global/hero-image.png"],
  },
};

export default function RootLayout({ children }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: "Khodiyar Oil Mill",
    description:
      "Traditional oil mill producing 100% pure, chemical-free steam-heated groundnut oil near Rajkot with home delivery across Gujarat.",
    url: SITE_URL,
    logo: `${SITE_URL}/global/logo.png`,
    image: `${SITE_URL}/global/hero-image.png`,
    telephone: "+91-70431-69204",
    email: "khodiyaroilmill@outlook.com",
    priceRange: "₹₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "17:00",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Motavadala, Kalavad",
      addressLocality: "Motavadala, Kalavad",
      addressRegion: "Gujarat",
      postalCode: "361162",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.2687925,
      longitude: 70.4717563,
    },
    areaServed: [
      { "@type": "City", name: "Rajkot" },
      { "@type": "City", name: "Kalavad" },
      { "@type": "City", name: "Jamnagar" },
      { "@type": "City", name: "Ahmedabad" },
      { "@type": "City", name: "Gandhinagar" },
      { "@type": "City", name: "Surat" },
      { "@type": "State", name: "Gujarat" },
      { "@type": "Country", name: "India" },
    ],
    hasMap:
      "https://maps.google.com/?q=Jay+Khodiyal+mini+oil+mill+Motavadala+Kalavad+Jamnagar",
  };

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${playfair.variable} ${gujarati.variable}`}
    >
      <body>
        {/* LocalBusiness Schema */}
        <Script
          id="localbusiness-schema"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />

        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-D87L8S86DV"
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-D87L8S86DV');
            `,
          }}
        />

        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
