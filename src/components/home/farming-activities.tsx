"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { farmingActivities } from "@/data/farming";
import { cn } from "@/lib/utils";

export function FarmingActivities() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our Work</span>
          <h2>Our Farming Activities</h2>
          <p>
            A diversified agricultural enterprise operating across poultry,
            pig and crop farming in Rwanda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {farmingActivities.map((activity) => (
            <article
              key={activity.id}
              className={cn(
                "premium-card group overflow-hidden flex flex-col",
                "hover:border-brand-fresh/50",
              )}
            >
              <div className="relative h-60 overflow-hidden">
                <Image
                  src={activity.image}
                  alt={activity.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors" />
              </div>
              <div className="card-content">
                <h3 className="card-title group-hover:text-brand-forest transition-colors">
                  {activity.title}
                </h3>
                <p className="card-description mb-6 flex-1">
                  {activity.description}
                </p>
                <Link
                  href={activity.linkHref || "#"}
                  className="inline-flex items-center gap-2 text-sm font-medium text-brand-forest hover:text-brand-fresh transition-colors"
                >
                  {activity.linkText} <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}