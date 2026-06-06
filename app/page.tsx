import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { Preloader } from "@/components/layout/Preloader";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { GallerySection } from "@/components/sections/GallerySection";
import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { OrderRequestSection } from "@/components/sections/OrderRequestSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ReviewsSection } from "@/components/sections/ReviewsSection";
import { SignaturePastries } from "@/components/sections/SignaturePastries";
import { StorySection } from "@/components/sections/StorySection";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { VisitSection } from "@/components/sections/VisitSection";
import { business } from "@/lib/data";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    name: business.name,
    description: business.shortDescription,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postal,
      addressCountry: "US",
    },
    telephone: business.phone,
    email: business.email,
    openingHoursSpecification: business.hours.map((hour) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hour.day,
      opens: hour.open,
      closes: hour.close,
    })),
    priceRange: "$$",
    servesCuisine: ["Italian", "European Bakery"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <StorySection />
        <SignaturePastries />
        <MenuSection />
        <ProcessSection />
        <GallerySection />
        <ReviewsSection />
        <VisitSection />
        <OrderRequestSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
