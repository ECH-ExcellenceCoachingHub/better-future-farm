import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductDetail } from "@/components/products/product-detail";
import { getProductBySlug } from "@/data/products";
import { buildSEO } from "@/lib/seo";

export function generateStaticParams() {
  return [
    { slug: "fresh-eggs" },
    { slug: "live-chickens" },
    { slug: "live-pigs" },
    { slug: "piglets" },
    { slug: "breeding-pigs" },
    { slug: "layer-hens" },
    { slug: "broiler-chickens" },
    { slug: "poultry-feed" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Not Found" };
  return buildSEO({
    title: product.name,
    description: product.shortDescription || product.description,
    path: `/products/${product.slug}`,
  });
}

function ProductLoading() {
  return (
    <div className="flex flex-col min-h-[400px]">
      <Header />
      <main className="flex-grow">
        <section className="section">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-10">
              <Link href="/" className="hover:text-brand-forest transition-colors">
                Home
              </Link>
              <span className="size-3.5 text-charcoal">/</span>
              <Link href="/products" className="hover:text-brand-forest transition-colors">
                Products
              </Link>
              <span className="size-3.5 text-charcoal">/</span>
              <span className="text-charcoal">Loading…</span>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

async function ProductContent({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <section className="section">
      <div className="container mx-auto px-4">
        <nav className="flex items-center gap-1 text-xs text-muted-foreground mb-10">
          <Link href="/" className="hover:text-brand-forest transition-colors">
            Home
          </Link>
          <span className="size-3.5 text-charcoal">/</span>
          <Link href="/products" className="hover:text-brand-forest transition-colors">
            Products
          </Link>
          <span className="size-3.5 text-charcoal">/</span>
          <span className="text-charcoal">{product.name}</span>
        </nav>
        <ProductDetail product={product} />
      </div>
    </section>
  );
}

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <Suspense fallback={<ProductLoading />}>
          <ProductContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
