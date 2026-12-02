
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/common/section-header";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Sprout,
  HeartHandshake,
  PawPrint,
  CheckCircle2,
} from "lucide-react";
import { buildSEO } from "@/lib/seo";

export const metadata: Metadata = buildSEO({
  title: "Sustainability",
  description:
    "Better Future Farm's commitment to responsible agriculture, animal welfare and sustainable farming in Rwanda.",
  path: "/sustainability",
});

const pillars = [
  {
    title: "Responsible Farming",
    desc:
      "We manage our poultry and pig operations with care, prioritizing animal welfare and humane handling at every stage.",
    icon: Sprout,
  },
  {
    title: "Sustainable Production",
    desc:
      "Our crop and livestock production aims to protect soil health, use resources carefully and support long-term agricultural productivity.",
    icon: Leaf,
  },
  {
    title: "Animal Care",
    desc:
      "Healthy animals are the foundation of quality products. We provide proper feeding, housing and health management for our livestock.",
    icon: PawPrint,
  },
  {
    title: "Community Development",
    desc:
      "As a Rwandan enterprise, we contribute to local food production and farming livelihoods in our community.",
    icon: HeartHandshake,
  },
];

const practices = [
  "Responsible livestock management",
  "Attention to animal welfare",
  "Careful use of agricultural resources",
  "Commitment to quality production",
];

export default function SustainabilityPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-white">
      <Header />

      <main className="flex-grow">

        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden bg-[#0B2D20]">

          <div className="absolute inset-0 -z-10">
            <Image
              src="https://picsum.photos/id/170/1600/900"
              alt="Agricultural landscape representing sustainable farming"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-[#061D14]/45" />

            <div className="absolute inset-0 bg-gradient-to-r from-[#061D14]/90 via-[#061D14]/65 to-transparent" />
          </div>

          <div className="container mx-auto flex min-h-[300px] items-center justify-center px-5 py-20 text-center sm:min-h-[360px] sm:px-8 lg:min-h-[430px] lg:py-28">

            <div className="max-w-3xl">

              <div className="mb-5 flex items-center justify-center gap-3">
                <span className="h-[2px] w-8 bg-[#BBDDAD]" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8EED4]">
                  Better Future Farm
                </span>

                <span className="h-[2px] w-8 bg-[#BBDDAD]" />
              </div>

              <h1 className="serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Growing Responsibly
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-lg">
                Caring for animals, respecting the land and
                supporting a better agricultural future for Rwanda.
              </p>

            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="bg-[#F8FAF6] py-16 sm:py-20 lg:py-24">

          <div className="container mx-auto px-5 sm:px-8">

            <div className="mx-auto max-w-3xl text-center">

              <SectionHeader
                title="Our Approach to Responsible Agriculture"
                eyebrow="Sustainability"
                description="Better Future Farm is committed to responsible agricultural practices that care for animals, protect the land and support our community."
              />

            </div>

            {/* Sustainability pillars */}
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {pillars.map((pillar) => {
                const Icon = pillar.icon;

                return (
                  <div
                    key={pillar.title}
                    className="group rounded-2xl border border-[#E3EAE0] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A9CBA5] hover:shadow-lg sm:p-7"
                  >

                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2E7] transition-colors duration-300 group-hover:bg-[#174B32]">

                      <Icon
                        size={27}
                        strokeWidth={1.8}
                        className="text-[#39764D] transition-colors group-hover:text-white"
                      />

                    </div>

                    <h3 className="text-lg font-bold leading-snug text-[#173D2B]">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {pillar.desc}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>
        </section>

        {/* RESPONSIBLE FARMING */}
        <section className="bg-white py-16 sm:py-20 lg:py-24">

          <div className="container mx-auto px-5 sm:px-8">

            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

              {/* Image */}
              <div className="relative">

                <div className="relative h-[320px] overflow-hidden rounded-2xl shadow-xl sm:h-[420px] lg:h-[520px]">

                  <Image
                    src="https://picsum.photos/id/180/900/1100"
                    alt="Responsible agricultural farming practices"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061D14]/45 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-[#0B2D20]/80 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">

                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#BBDDAD]">
                      Our Commitment
                    </p>

                    <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                      Farming with Care and Responsibility
                    </h3>

                  </div>

                </div>

              </div>

              {/* Content */}
              <div>

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6A9C67]">
                  Our Practices
                </span>

                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#173D2B] sm:text-4xl">
                  What Sustainability Means at Our Farm
                </h2>

                <p className="mt-6 text-base leading-8 text-muted-foreground">
                  When you buy from Better Future Farm, you are
                  supporting an enterprise that values responsible
                  production. We focus on quality animals, careful
                  farming practices and honest service to our customers.
                </p>

                <div className="mt-8 space-y-5">

                  {practices.map((practice) => (
                    <div
                      key={practice}
                      className="flex items-start gap-3"
                    >

                      <CheckCircle2
                        size={21}
                        className="mt-0.5 shrink-0 text-[#4B8A55]"
                      />

                      <p className="text-sm leading-7 text-[#405449] sm:text-base">
                        {practice}
                      </p>

                    </div>
                  ))}

                </div>

                <div className="mt-9">
                  <Button
                    asChild
                    className="min-h-12 rounded-full bg-[#174B32] px-7 font-bold text-white hover:bg-[#205C3D]"
                  >
                    <Link href="/about">
                      Learn About Our Farm
                      <ArrowUpRight className="ml-2" size={17} />
                    </Link>
                  </Button>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* TRANSPARENCY */}
        <section className="bg-[#F5F8F2] py-16 sm:py-20 lg:py-24">

          <div className="container mx-auto px-5 sm:px-8">

            <div className="mx-auto max-w-3xl text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E3EFDF]">
                <Leaf size={27} className="text-[#39764D]" />
              </div>

              <span className="mt-6 block text-xs font-bold uppercase tracking-[0.2em] text-[#6A9C67]">
                Our Values
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#173D2B] sm:text-4xl">
                Transparency Matters
              </h2>

              <p className="mt-6 text-sm leading-8 text-muted-foreground sm:text-base">
                We do not make unverified claims about certifications
                or specific practices. As our operations grow, we will
                share confirmed information about our farming methods,
                sourcing and impact directly with our customers.
              </p>

            </div>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">

          <div className="mx-auto max-w-5xl rounded-3xl bg-[#0B2D20] px-6 py-12 text-center sm:px-12 sm:py-16">

            <h2 className="text-2xl font-bold text-white sm:text-4xl">
              Together, Let's Build a Better Future
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Discover our agricultural activities and learn
              more about our commitment to responsible farming.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

              <Button
                asChild
                className="min-h-12 rounded-full bg-[#E7F1E3] px-7 font-bold text-[#174B32] hover:bg-white"
              >
                <Link href="/contact">
                  Contact Us
                  <ArrowUpRight className="ml-2" size={17} />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="min-h-12 rounded-full border-white/50 bg-transparent px-7 font-bold text-white hover:bg-white hover:text-[#174B32]"
              >
                <Link href="/products">
                  Explore Products
                  <ArrowRight className="ml-2" size={17} />
                </Link>
              </Button>

            </div>

          </div>

        </section>

      </main>

      <Footer />
    </div>
  );
}
