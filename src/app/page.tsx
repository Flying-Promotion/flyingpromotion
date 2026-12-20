import CustomCursor from "@/components/CustomCursor";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import { BriefProvider } from "@/components/BriefProvider";
import Deliverables from "@/components/Deliverables";
import Solutions from "@/components/Solutions";
import Work from "@/components/Work";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { deliverables, site } from "@/lib/content";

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
      image: `${site.url}/images/image_1.png`,
      logo: `${site.url}/icon.svg`,
      priceRange: "€€€",
      areaServed: { "@type": "Place", name: "Worldwide" },
      knowsAbout: [
        "Product design",
        "Software development",
        "AI agents",
        "Fractional CPO",
        "Fractional CTO",
        "Business consulting",
        "Brand strategy",
        "Digital marketing video reels",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: deliverables.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.title,
            description: item.summary,
          },
        })),
      },
      makesOffer: [
        {
          "@type": "Offer",
          name: "Lead Team — Monthly Partnership",
          description: "A senior product or tech lead, or a full design, engineering and AI pod.",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "6000",
            priceCurrency: "EUR",
            unitText: "MONTH",
          },
        },
        {
          "@type": "Offer",
          name: "Sprint Build — Fixed-Price Project",
          description: "Validation sprint or full MVP build shipped into your repository.",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "8000",
            priceCurrency: "EUR",
            unitText: "WEEK",
          },
        },
      ],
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
      <CustomCursor />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main id="top" className="flex-1">
          <Hero />
          <Marquee />
          <BriefProvider>
            <Deliverables />
            <Solutions />
            <Work />
            <Pricing />
            <Contact />
          </BriefProvider>
        </main>
        <Footer />
      </div>
    </>
  );
}
