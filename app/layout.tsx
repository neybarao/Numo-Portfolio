import type { Metadata, Viewport } from "next";
import { Host_Grotesk } from "next/font/google";
import { questions, services, site } from "./content";
import { photoRevealScript } from "./photo";
import "./globals.css";

const hostGrotesk = Host_Grotesk({
  variable: "--font-host",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Woman in a long black coat striding through a giant coral diamond-shaped frame",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000" };

const id = (name: string) => `${site.url}/#${name}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": id("numo"),
      name: site.name,
      alternateName: "Numo Design",
      url: `${site.url}/`,
      logo: `${site.url}/logo.svg`,
      image: `${site.url}/og.jpg`,
      description: site.description,
      email: site.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Campo Grande",
        addressRegion: "MS",
        addressCountry: "BR",
      },
      areaServed: "Worldwide",
      sameAs: [
        "https://www.linkedin.com/company/designwithnumo/",
        "https://instagram.com/designwithnumo",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Design services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, description: s.description },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": id("website"),
      url: `${site.url}/`,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": id("numo") },
    },
    {
      "@type": ["WebPage", "FAQPage"],
      "@id": id("webpage"),
      url: `${site.url}/`,
      name: site.title,
      description: site.description,
      inLanguage: "en",
      isPartOf: { "@id": id("website") },
      about: { "@id": id("numo") },
      mainEntity: questions.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hostGrotesk.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: photoRevealScript }} />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
