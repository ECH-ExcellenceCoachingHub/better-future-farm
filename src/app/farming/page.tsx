import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/common/section-header";
import { farmingActivities } from "@/data/farming";
import { buildSEO } from "@/lib/seo";

export const metadata: Metadata = buildSEO({
  title: "Our Farming",
  description:
    "Discover our farming operations: poultry, pig and crop farming in Rwanda. Quality, responsible production you can trust.",
  path: "/farming",
});

export default function FarmingPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="section">
          <div className="container mx-auto px-4">
            <SectionHeader
              title="Our Farming Operations"
              eyebrow="Better Future Farm"
              description="We operate diversified farming across poultry, pigs and crops, committed to quality and responsible agriculture in Rwanda."
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12">
              {farmingActivities.map((activity) => (
                <Link
                  key={activity.id}
                  href={activity.linkHref || "/farming"}
                  className="group block"
                >
                  <article className="rounded-2xl border border-border overflow-hidden shadow-sm transition-all hover:border-brand-fresh/50 hover:shadow-xl">
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={activity.image}
                        alt={activity.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors" />
                      <div className="absolute bottom-0 left-0 p-6 w-full">
                        <h3 className="text-xl font-bold text-warm-white">
                          {activity.title}
                        </h3>
                      </div>
                    </div>
                    <div className="p-8">
                      <p className="text-muted-foreground leading-relaxed">
                        {activity.description}
                      </p>
                    </div>
                    <div className="px-8 pb-6">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-brand-forest hover:text-brand-fresh transition-colors">
                        {activity.linkText} <ArrowRight className="size-3.5" />
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section-bg">
          <div className="container mx-auto px-4 py-12 lg:py-20">
            <SectionHeader
              title="What We Produce"
              eyebrow="Our Products"
              description="Fresh eggs, live chickens, live pigs, piglets and breeding stock available for order."
              href="/products"
              hrefLabel="View All Products"
            />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
