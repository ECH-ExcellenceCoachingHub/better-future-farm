"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { galleryImages } from "@/data/gallery";

export function GalleryPreview() {
  const featured = galleryImages.slice(0, 6);
  return (
    <section className="section">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row justify-between items-end lg:items-center gap-6 mb-12 lg:mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-fresh uppercase mb-3">
              Gallery
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal tracking-tight leading-tight mb-6">
              Farm in Pictures
            </h2>
            <p className="text-muted-foreground">
              A look at our poultry, pigs, crops and farm facilities.
            </p>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-forest hover:text-brand-fresh transition-colors"
          >
            View Full Gallery <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {featured.map((item) => (
            <div
              key={item.id}
              className="relative h-64 overflow-hidden rounded-2xl border border-border group"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-brand-forest/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-warm-white text-sm font-medium uppercase tracking-wider">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
