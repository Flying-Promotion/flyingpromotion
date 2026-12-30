import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { BriefProvider } from "@/components/BriefProvider";
import Deliverables from "@/components/Deliverables";
import Solutions from "@/components/Solutions";
import Work from "@/components/Work";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { campaigns, services, site } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      email: site.email,
      description: site.description,
      slogan: site.tagline,
      image: `${site.url}/images/og.png`,
      logo: `${site.url}/icon.svg`,
      areaServed: { "@type": "Place", name: "Worldwide" },
      knowsAbout: [
        "Brand films",
        "Social media reels",
        "Ad creative",
        "Website design",
        "Brand strategy",
        "Software development",
        "AI agents",
        "Business consulting",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: [
          ...campaigns.map((item) => ({ name: item.name, description: item.line })),
          ...services.map((item) => ({ name: item.title, description: item.summary })),
        ].map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", ...service },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <BriefProvider>
        <Header />
        <main id="top">
          <Hero />
          <Work />
          <Deliverables />
          <Solutions />
          <Pricing />
          <Contact />
        </main>
        <Footer />
      </BriefProvider>
    </>
  );
}
