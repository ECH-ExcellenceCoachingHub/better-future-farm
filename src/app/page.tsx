import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import { Hero } from "@/components/home/hero";
import { BusinessHighlights } from "@/components/home/business-highlights";
import { About } from "@/components/home/about";
import { FeaturedProducts } from "@/components/home/featured-products";
import { SustainabilitySection } from "@/components/home/sustainability";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { siteConfig } from "@/config/site";
import { buildSEO } from "@/lib/seo";

export const metadata: Metadata = buildSEO({
  title: "Home",
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <BusinessHighlights />
        <About />
        <FeaturedProducts />
        <SustainabilitySection />
        <GalleryPreview />
      </main>
      <Footer />
    </div>
  );
}
