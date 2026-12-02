"use client";

import { CheckCircle2, Leaf, ShieldCheck, Truck, HandHeart } from "lucide-react";

const reasons = [
  {
    title: "Quality-focused production",
    desc:
      "We raise healthy poultry and pigs under humane conditions, focused on consistent quality for our customers.",
    icon: CheckCircle2,
  },
  {
    title: "Responsible farming",
    desc:
      "Our operations follow responsible agricultural practices that care for animals, land and people.",
    icon: Leaf,
  },
  {
    title: "Diverse agricultural operations",
    desc:
      "From poultry and pigs to crop production, we offer a range of products to meet different needs.",
    icon: ShieldCheck,
  },
  {
    title: "Customer-focused service",
    desc:
      "We work directly with households and businesses, ready to answer your questions and confirm availability.",
    icon: HandHeart,
  },
  {
    title: "Local Rwandan agriculture",
    desc:
      "Based in Rwanda, we support local food production and farming livelihoods in our community.",
    icon: Truck,
  },
];

export function WhyChoose() {
  return (
    <section className="section section-bg">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Our Promise</span>
          <h2>Why Choose Better Future Farm?</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.title}
                className="premium-card p-10 flex flex-col items-center text-center hover:border-brand-fresh/50"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-fresh/10 flex items-center justify-center text-brand-fresh mb-6 shrink-0">
                  <Icon className="size-6" aria-hidden="true" />
                </div>
                <h3 className="card-title mb-4">
                  {reason.title}
                </h3>
                <p className="card-description">
                  {reason.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}