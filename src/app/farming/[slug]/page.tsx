import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/common/section-header";
import { getActivityBySlug } from "@/data/farming";
import { products, featuredProducts } from "@/data/products";
import { Button } from "@/components/ui/button";
import { QuickOrderButton } from "@/components/common/quick-order-button";
import { buildSEO } from "@/lib/seo";

export function generateStaticParams() {
  return [
    { slug: "poultry" },
    { slug: "pig-farming" },
    { slug: "crop-farming" },
    { slug: "other-activities" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) return { title: "Not Found" };
  return buildSEO({
    title: activity.title,
    description: activity.description,
    path: `/farming/${slug}`,
  });
}

export default async function FarmingDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);
  if (!activity) notFound();

  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="relative">
          <div className="relative h-[500px] lg:h-[580px] overflow-hidden">
            <Image
              src={activity.image}
              alt={activity.title}
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-forest/85 via-brand-forest/30 to-transparent" />
            <div className="container mx-auto px-4 relative z-10 h-full flex items-end pb-12 lg:pb-20">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-fresh/10 text-brand-fresh text-xs font-semibold tracking-wider uppercase mb-4">
                  Farming Operation
                </span>
                <h1 className="serif text-4xl md:text-5xl font-bold text-warm-white tracking-tight leading-tight mb-4">
                  {activity.title}
                </h1>
                <p className="text-lg text-warm-white/90 leading-relaxed">
                  {activity.description}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-bg">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-8">
                <SectionHeader
                  title={`About ${activity.title}`}
                  eyebrow={activity.title}
                />
                <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl">
                  {activity.description}
                  <br />
                  <br />
                  We manage this operation with a focus on quality, animal
                  welfare and responsible production. Select a category below to
                  explore the products available and place an order via
                  WhatsApp.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                  {(activity.items || []).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-border p-8 hover:border-brand-fresh/50 transition-all"
                    >
                      <h3 className="text-lg font-bold text-charcoal mb-3">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                      <Link
                        href="/products"
                        className="inline-flex items-center gap-1 mt-5 text-sm font-medium text-brand-forest hover:text-brand-fresh transition-colors"
                      >
                        View products <span className="size-3.5">→</span>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
              <div className="lg:col-span-4">
                <div className="rounded-2xl border border-border p-8 bg-white sticky top-24">
                  <h3 className="text-lg font-bold text-charcoal mb-4">
                    Order from this farm
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    Select a product below to open a WhatsApp enquiry with your
                    details prefilled.
                  </p>
                  <div className="space-y-4">
                    {products.map((product) => (
                      <QuickOrderButton key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {featuredProducts.length > 0 && (
          <section className="section section-bg">
            <div className="container mx-auto px-4 py-12 lg:py-20">
              <SectionHeader
                title="Featured Products"
                eyebrow="Related"
                description="Browse our featured products and place an order via WhatsApp."
                href="/products"
                hrefLabel="View All Products"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
                {featuredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="bg-white rounded-2xl border border-border p-8 flex flex-col hover:border-brand-fresh/50 transition-all group"
                  >
                    <div className="relative h-56 overflow-hidden rounded-lg mb-6 border border-border">
                      <Link href={`/products/${product.slug}`}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      </Link>
                    </div>
                    <Link href={`/products/${product.slug}`}>
                      <h3 className="text-lg font-bold text-charcoal mb-2 group-hover:text-brand-forest transition-colors">
                        {product.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-muted-foreground mb-6 uppercase tracking-wider font-medium">
                      {product.category}
                    </p>
                    <div className="mt-auto pt-6 border-t border-border flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-charcoal">
                        {product.unit ? `Unit: ${product.unit}` : "Order now"}
                      </span>
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="flex-1 text-brand-forest border-brand-forest hover:bg-brand-forest hover:text-warm-white transition-all"
                      >
                        <Link href={`/products/${product.slug}`}>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
