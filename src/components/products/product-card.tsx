"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Truck, ShieldCheck } from "lucide-react";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact";
}

export function ProductCard({
  product,
  variant = "default",
}: ProductCardProps) {
  return (
    <article
      className={cn(
        "bg-white rounded-xl border border-border p-6 flex flex-col hover:border-brand-forest/50 transition-colors group",
        variant === "compact" && "p-4 flex-row items-center gap-4",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-lg mb-4 border border-border",
          variant === "compact" && "h-32 w-48 mb-0 flex-shrink-0",
        )}
      >
        <Link href={`/products/${product.slug}`} className="block">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 25vw"
            loading="lazy"
          />
          {product.availability && product.availability !== "in_stock" && (
            <span className="absolute top-2 right-2 px-2.5 py-1 rounded bg-brand-charcoal text-warm-white text-[10px] font-medium uppercase tracking-wider">
              {product.availability.replace("_", " ").toUpperCase()}
            </span>
          )}
        </Link>
      </div>

      {variant === "default" ? (
        <>
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-lg font-bold text-charcoal mb-1 group-hover:text-brand-forest transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-brand-fresh font-medium uppercase tracking-wider mb-3">
            {product.category}
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
            {product.shortDescription}
          </p>
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-border">
            <span className="text-sm font-medium text-charcoal">
              {product.unit ? `Unit: ${product.unit}` : "Order via WhatsApp"}
            </span>
            <Button
              size="sm"
              variant="outline"
              asChild
              className="flex-1 text-brand-forest border-brand-forest hover:bg-brand-forest hover:text-warm-white"
            >
              <Link href={`/products/${product.slug}`}>
                View Details <ChevronRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </>
      ) : (
        <div className="flex-1 min-w-0">
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-base font-bold text-charcoal mb-1 group-hover:text-brand-forest transition-colors">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-brand-fresh font-medium uppercase tracking-wider mb-1">
            {product.category}
          </p>
          <p className="text-xs text-muted-foreground line-clamp-2">
            {product.shortDescription}
          </p>
          <Button
            size="sm"
            asChild
            className="mt-2 text-brand-forest border-brand-forest hover:bg-brand-forest hover:text-warm-white"
          >
            <Link href={`/products/${product.slug}`}>View Details</Link>
          </Button>
        </div>
      )}
    </article>
  );
}
