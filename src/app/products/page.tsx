import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/common/section-header";
import { featuredProducts } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";
import { buildSEO } from "@/lib/seo";

const categories = [
  { key: "all", label: "All Products" },
  { key: "poultry", label: "Poultry Products" },
  { key: "pig", label: "Pig Products" },
  { key: "crop", label: "Crop Products" },
  { key: "other", label: "Other Products" },
];

export const metadata: Metadata = buildSEO({
  title: "Our Products",
  description:
    "Browse our product catalogue: fresh eggs, live chickens, live pigs, piglets, breeding stock and more. Order via WhatsApp.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="section">
          <div className="container mx-auto px-4">
            <SectionHeader
              title="Our Products"
              eyebrow="Product Catalogue"
              description="Fresh, quality farm products available for order. Select a product to view details and order via WhatsApp."
            />

            <div className="flex flex-col lg:flex-row gap-6 mb-14 items-start lg:items-center">
              <div className="flex flex-wrap gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.key}
                    className="px-5 py-2 rounded-full text-sm font-medium border border-border text-muted-foreground hover:bg-brand-forest hover:text-warm-white hover:border-brand-forest transition-all"
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="flex w-full lg:w-auto">
                <input
                  type="text"
                  placeholder="Search products…"
                  className="w-full lg:w-72 px-5 py-2.5 rounded-lg border border-border text-charcoal placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-brand-forest transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
