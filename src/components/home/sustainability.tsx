"use client";

import Image from "next/image";

export function SustainabilitySection() {
  return (
    <section className="section section-forest relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative h-[520px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="https://picsum.photos/id/130/1200/800"
                alt="Sustainable farming at Better Future Farm"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/40" />
              <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t from-brand-forest-deep via-transparent to-transparent">
                <h3 className="text-xl md:text-2xl font-bold text-warm-white">
                  Growing Responsibly for a Better Tomorrow
                </h3>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-gold-light uppercase mb-3">
              Sustainability
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-warm-white tracking-tight leading-tight mb-6">
              Responsible Agriculture
            </h2>
            <p className="text-lg text-warm-white/85 leading-relaxed mb-8">
              Better Future Farm is committed to responsible agricultural
              practices. We care for our animals, protect the land we farm and
              support the communities around us.
            </p>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-brand-fresh/20 flex items-center justify-center text-brand-fresh shrink-0">
                  <span className="text-xs font-medium">&#10003;</span>
                </div>
                <p className="text-warm-white/85 leading-relaxed">
                  Humane animal care across our poultry and pig operations.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-brand-fresh/20 flex items-center justify-center text-brand-fresh shrink-0">
                  <span className="text-xs font-medium">&#10003;</span>
                </div>
                <p className="text-warm-white/85 leading-relaxed">
                  Responsible crop production that protects soil health.
                </p>
              </li>
              <li className="flex items-start gap-4">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-brand-fresh/20 flex items-center justify-center text-brand-fresh shrink-0">
                  <span className="text-xs font-medium">&#10003;</span>
                </div>
                <p className="text-warm-white/85 leading-relaxed">
                  A commitment to sustainable, long-term farming in Rwanda.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}