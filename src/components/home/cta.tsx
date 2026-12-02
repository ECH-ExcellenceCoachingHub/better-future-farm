"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="section section-forest relative overflow-hidden">
      <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay pointer-events-none" />
      <div className="relative z-10 container mx-auto px-4 py-12 lg:py-16 text-center">
        <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-gold uppercase mb-4">
          Ready to Order?
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-warm-white tracking-tight leading-tight mb-6">
          Get Fresh Farm Products Delivered
        </h2>
        <p className="text-lg text-warm-white/85 max-w-2xl mx-auto leading-relaxed mb-10">
          Select your products and place your order through WhatsApp. We will
          confirm availability and pricing with you directly.
        </p>
        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Button
            size="lg"
            className="px-12 py-4 text-lg bg-warm-white text-brand-charcoal hover:bg-brand-gold hover:text-brand-charcoal transition-all"
            asChild
          >
            <Link href="/products">Browse Products</Link>
          </Button>
          <Button
            size="lg"
            className="px-12 py-4 text-lg border border-warm-white/40 text-warm-white hover:bg-white/10 transition-all"
            asChild
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}


