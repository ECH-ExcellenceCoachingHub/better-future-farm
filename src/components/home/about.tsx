
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  Sprout,
  Target,
  Heart,
} from "lucide-react";

const highlights = [
  {
    icon: Sprout,
    title: "Diversified Agriculture",
    description:
      "Poultry, pig farming and crop production working together to support a stronger agricultural sector.",
  },
  {
    icon: CheckCircle2,
    title: "Commitment to Quality",
    description:
      "A focus on responsible farming practices, healthy production and customer satisfaction.",
  },
  {
    icon: Heart,
    title: "Sustainable Growth",
    description:
      "Building agricultural operations that create lasting value for communities and future generations.",
  },
];

export function About() {
  return (
    <section className="section section-bg relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-brand-sage/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-brand-gold/5 blur-3xl pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-20 items-center">

          {/* IMAGE SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 order-2 lg:order-1"
          >
            <div className="relative max-w-2xl mx-auto">

              {/* Decorative frame */}
              <div className="absolute -top-4 -left-4 w-32 h-32 border-t-2 border-l-2 border-brand-gold/70 rounded-tl-3xl" />

              {/* Main image */}
              <div className="relative h-[360px] sm:h-[460px] lg:h-[540px] overflow-hidden rounded-2xl lg:rounded-3xl shadow-2xl group">
                <Image
                  src="https://picsum.photos/id/110/1200/800"
                  alt="Agricultural landscape representing Better Future Farm in Rwanda"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-forest-deep/60 via-transparent to-transparent" />

                {/* Image label */}
                <div className="absolute top-5 left-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-md px-4 py-2 shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" />
                    <span className="text-xs font-bold tracking-wide text-brand-forest">
                      ROOTED IN AGRICULTURE
                    </span>
                  </div>
                </div>

                {/* Bottom image text */}
                <div className="absolute bottom-7 left-6 right-6 sm:left-8 sm:right-8">
                  <p className="text-xs uppercase tracking-[0.2em] text-brand-gold-light font-bold mb-3">
                    Better Future Farm
                  </p>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold leading-tight max-w-md">
                    Growing today for a better tomorrow.
                  </h3>
                </div>
              </div>

              {/* Floating quality card */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="relative sm:absolute sm:-bottom-8 sm:-right-6 lg:-right-10 mt-5 sm:mt-0 max-w-sm bg-white rounded-2xl p-5 sm:p-6 shadow-xl border border-brand-sage/50"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-sage/50 flex items-center justify-center shrink-0">
                    <Leaf className="w-6 h-6 text-brand-forest" />
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-brand-charcoal mb-1">
                      Quality-Focused Production
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Committed to responsible poultry, pig and crop farming.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative bottom frame */}
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-brand-gold/60 rounded-bl-3xl -z-10" />
            </div>
          </motion.div>

          {/* CONTENT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-6 order-1 lg:order-2"
          >
            <div className="max-w-xl">

              {/* Eyebrow */}
              <div className="inline-flex items-center gap-3 mb-5">
                <span className="w-9 h-[2px] bg-brand-gold" />
                <span className="text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase text-brand-green">
                  Who We Are
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold text-brand-charcoal leading-[1.15] tracking-tight mb-6">
                Agriculture with a vision for a{" "}
                <span className="text-brand-green">
                  better future.
                </span>
              </h2>

              {/* Description */}
              <p className="text-base sm:text-lg text-muted-foreground leading-[1.85] mb-8">
                Better Future Farm is a Rwandan agricultural enterprise
                specializing in poultry and pig farming, alongside crop
                production. We are driven by a commitment to quality,
                innovation and sustainable agricultural development.
              </p>

              {/* Highlights */}
              <div className="space-y-6">
                {highlights.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.5,
                        delay: index * 0.15,
                      }}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-11 h-11 rounded-xl bg-brand-sage/50 flex items-center justify-center shrink-0 transition-colors duration-300 group-hover:bg-brand-forest">
                        <Icon className="w-5 h-5 text-brand-forest transition-colors duration-300 group-hover:text-white" />
                      </div>

                      <div>
                        <h3 className="text-base sm:text-lg font-bold text-brand-charcoal mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Button
                  asChild
                  className="h-12 rounded-full px-7 bg-brand-forest hover:bg-brand-forest-dark text-white shadow-lg shadow-brand-forest/15 transition-all duration-300 hover:-translate-y-1"
                >
                  <Link href="/about">
                    Discover Our Story
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-bold text-brand-forest hover:text-brand-gold transition-colors"
                >
                  Get in Touch
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
