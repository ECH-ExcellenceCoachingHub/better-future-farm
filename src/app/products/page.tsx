
import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductsCatalog } from "@/components/products/products-catalog";
import { SectionHeader } from "@/components/common/section-header";
import { buildSEO } from "@/lib/seo";

export const metadata: Metadata = buildSEO({
  title: "Our Products",
  description:
    "Explore our full catalogue of fresh eggs, chickens, pigs, piglets, crops, animal feeds and other quality farm products. Order directly via WhatsApp.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-grow">
        <section className="section">
          <div className="container mx-auto px-4">
            <SectionHeader
              title="Our Products"
              eyebrow="Product Catalogue"
              description="Discover quality farm products carefully produced and selected for households, farmers and businesses across Rwanda."
            />

            <ProductsCatalog />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
