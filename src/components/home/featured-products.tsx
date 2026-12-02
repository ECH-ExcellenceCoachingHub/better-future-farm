"use client";

import Link from "next/link";
import { featuredProducts } from "@/data/products";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FeaturedProducts() {
  return (
    <section className="section section-bg">
      <div className="container">
        <div className="flex flex-col lg:flex-row justify-between items-end lg:items-center gap-6 mb-12 lg:mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-fresh uppercase mb-3">
              Featured
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-charcoal tracking-tight leading-tight mb-6">
              Featured Products
            </h2>
            <p className="text-muted-foreground">
              Fresh from our farm to your table. Select a product to order via
              WhatsApp.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button asChild className="px-6 py-2.5 text-sm text-brand-forest border border-brand-forest hover:bg-brand-forest hover:text-warm-white transition-all">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <article
              key={product.id}
              className={cn(
                "premium-card group overflow-hidden flex flex-col",
                "hover:border-brand-fresh/50",
              )}
            >
              <div className="relative h-64 overflow-hidden">
                <Link href={`/products/${product.slug}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="card-img group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </Link>
                <span className="absolute top-4 right-4 px-3 py-1 rounded bg-brand-forest text-warm-white text-[10px] font-medium uppercase tracking-wider">
                  {product.availability?.replace("_", " ").toUpperCase() ||
                    "IN STOCK"}
                </span>
              </div>
              <div className="card-content flex flex-col">
                <Link href={`/products/${product.slug}`}>
                  <h3 className="card-title group-hover:text-brand-forest transition-colors">
                    {product.name}
                  </h3>
                </Link>
                <p className="text-xs text-brand-fresh font-medium uppercase tracking-wider mb-3">
                  {product.category}
                </p>
                <p className="card-description mb-8 flex-1">
                  {product.shortDescription}
                </p>
                <div className="flex items-center justify-between gap-4 pt-6 border-t border-border">
                  <span className="text-sm font-medium text-brand-charcoal">
                    {product.unit ? `Unit: ${product.unit}` : "Order now"}
                  </span>
                  <Button
                    size="sm"
                    asChild
                    className="text-brand-forest border-brand-forest hover:bg-brand-forest hover:text-warm-white transition-all"
                  >
                    <Link href={`/products/${product.slug}`}>
                      View Details
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}