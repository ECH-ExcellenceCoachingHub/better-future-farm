
"use client";

import Link from "next/link";
import { Bird, PiggyBank, Wheat, ArrowUpRight } from "lucide-react";

const highlights = [
  {
    title: "Poultry Farming",
    icon: Bird,
    desc: "Quality broilers, layers and fresh eggs.",
  },
  {
    title: "Pig Farming",
    icon: PiggyBank,
    desc: "Healthy pigs, piglets and breeding stock.",
  },
  {
    title: "Crop Production",
    icon: Wheat,
    desc: "Productive and responsible crop farming.",
  },
];

export function BusinessHighlights() {
  return (
    <section className="relative border-y border-[#E7EDE4] bg-[#F8FAF6]">
      <div className="container mx-auto px-5 py-12 sm:px-8 sm:py-16 lg:py-20">

        {/* Section heading */}
        <div className="mx-auto mb-9 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6A9C67]">
            What We Do
          </span>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#173D2B] sm:text-3xl">
            Our Farming Activities
          </h2>

          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            Discover our key agricultural activities and the
            products we proudly offer.
          </p>
        </div>

        {/* Highlights */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href="/farming"
                className="group relative flex min-h-[190px] flex-col rounded-2xl border border-[#E3EAE0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A9CBA5] hover:shadow-xl sm:p-7"
              >

                {/* Icon */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2E7] text-[#39764D] transition-all duration-300 group-hover:bg-[#174B32] group-hover:text-white">
                  <Icon size={24} strokeWidth={1.8} />
                </div>

                {/* Content */}
                <div className="mt-5 flex items-center justify-between gap-3">

                  <h3 className="text-lg font-bold text-[#173D2B] transition-colors group-hover:text-[#39764D]">
                    {item.title}
                  </h3>

                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-[#8BA58B] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#174B32]"
                  />

                </div>

                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.desc}
                </p>

              </Link>
            );
          })}

        </div>
      </div>
    </section>
  );
}
