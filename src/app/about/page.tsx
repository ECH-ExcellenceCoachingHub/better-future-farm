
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
  Sprout,
  Wheat,
  HeartHandshake,
  Leaf,
  CheckCircle2,
  Bird,
  PiggyBank,
} from "lucide-react";
import { buildSEO } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildSEO({
  title: "About Us",
  description:
    "Learn about Better Future Farm, a Rwandan agricultural enterprise specializing in poultry and pig farming, alongside crop production.",
  path: "/about",
});

const operations = [
  {
    icon: Bird,
    title: "Poultry Farming",
    description: "Broilers, layers and quality egg production.",
  },
  {
    icon: PiggyBank,
    title: "Pig Farming",
    description: "Live pigs, piglets and breeding stock.",
  },
  {
    icon: Wheat,
    title: "Crop Production",
    description: "Productive and responsible crop farming.",
  },
];

const commitments = [
  "Quality-focused agricultural production",
  "Responsible and humane animal care",
  "Sustainable farming practices",
  "Customer-focused service and reliability",
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-white">
      <Header />

      <main className="flex-grow">

        {/* PAGE HERO */}
        <section className="relative isolate overflow-hidden bg-[#0B2D20]">

          <div className="absolute inset-0 -z-10">
            <Image
              src="https://picsum.photos/id/150/1600/700"
              alt="Better Future Farm agricultural landscape"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-[#061D14]/50" />

            <div className="absolute inset-0 bg-gradient-to-r from-[#061D14]/90 via-[#061D14]/65 to-transparent" />
          </div>

          <div className="container mx-auto flex min-h-[300px] items-center px-5 py-20 text-center sm:min-h-[360px] sm:px-8 lg:min-h-[430px] lg:py-28">

            <div className="mx-auto max-w-3xl">

              <div className="mb-5 flex items-center justify-center gap-3">
                <span className="h-[2px] w-8 bg-[#BBDDAD]" />

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D8EED4]">
                  Better Future Farm
                </span>

                <span className="h-[2px] w-8 bg-[#BBDDAD]" />
              </div>

              <h1 className="serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                About Better Future Farm
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-lg">
                Growing agriculture, raising livestock and building
                a better, more sustainable future for Rwanda.
              </p>

              <div className="mt-7">
                <Link
                  href="/products"
                  className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#E7F1E3] px-6 text-sm font-bold text-[#174B32] transition-all hover:-translate-y-1 hover:bg-white"
                >
                  Explore Our Products
                  <ArrowUpRight size={18} />
                </Link>
              </div>

            </div>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="bg-[#F8FAF6] py-16 sm:py-20 lg:py-24">

          <div className="container mx-auto px-5 sm:px-8">

            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

              {/* Story content */}
              <div className="space-y-8">

                <SectionHeader
                  title="Our Story"
                  eyebrow="Who We Are"
                  description={siteConfig.description}
                />

                <div className="space-y-5">

                  <h2 className="text-2xl font-bold tracking-tight text-[#173D2B] sm:text-3xl">
                    Growing with Purpose.
                    <span className="block text-[#6A9C67]">
                      Building for Tomorrow.
                    </span>
                  </h2>

                  <p className="text-base leading-8 text-muted-foreground">
                    Better Future Farm is a Rwandan agricultural
                    enterprise specializing in poultry and pig
                    farming, alongside crop production. We are
                    committed to quality, innovation and sustainable
                    agriculture, serving customers and partners
                    across Rwanda.
                  </p>

                  <p className="text-base leading-8 text-muted-foreground">
                    Through responsible farming practices and a
                    commitment to quality, we aim to contribute
                    to agricultural development and a stronger
                    future for our communities.
                  </p>

                </div>

                {/* Key values */}
                <div className="grid grid-cols-1 gap-4 pt-3 sm:grid-cols-2">

                  <div className="flex items-center gap-3 rounded-xl border border-[#E2EAE0] bg-white p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9F2E5]">
                      <Sprout className="text-[#39764D]" size={22} />
                    </span>

                    <div>
                      <h3 className="text-sm font-bold text-[#173D2B]">
                        Sustainable Growth
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Responsible agriculture
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E2EAE0] bg-white p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9F2E5]">
                      <HeartHandshake className="text-[#39764D]" size={22} />
                    </span>

                    <div>
                      <h3 className="text-sm font-bold text-[#173D2B]">
                        Quality & Trust
                      </h3>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Customer commitment
                      </p>
                    </div>
                  </div>

                </div>

              </div>

              {/* Story image */}
              <div className="relative">

                <div className="relative h-[320px] overflow-hidden rounded-2xl shadow-xl sm:h-[420px] lg:h-[520px]">

                  <Image
                    src="https://picsum.photos/id/160/900/1100"
                    alt="Agricultural farm facilities"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#061D14]/50 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/20 bg-[#0B2D20]/80 p-5 text-white backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#BBDDAD]">
                      Better Future Farm
                    </p>

                    <p className="mt-2 text-lg font-bold sm:text-xl">
                      Growing Agriculture. Raising a Better Future.
                    </p>
                  </div>

                </div>

              </div>

            </div>
          </div>
        </section>

        {/* OUR OPERATIONS */}
        <section className="bg-white py-16 sm:py-20 lg:py-24">

          <div className="container mx-auto px-5 sm:px-8">

            <div className="mx-auto mb-12 max-w-2xl text-center">

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6A9C67]">
                What We Do
              </span>

              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#173D2B] sm:text-4xl">
                Our Farming Operations
              </h2>

              <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
                Our agricultural activities focus on livestock,
                poultry and crop production.
              </p>

            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {operations.map((operation) => {
                const Icon = operation.icon;

                return (
                  <div
                    key={operation.title}
                    className="group rounded-2xl border border-[#E5EBE2] bg-[#FAFCF9] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#A9CBA5] hover:shadow-xl sm:p-9"
                  >

                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F1E5] transition-colors group-hover:bg-[#174B32]">
                      <Icon
                        size={27}
                        className="text-[#39764D] transition-colors group-hover:text-white"
                      />
                    </div>

                    <h3 className="text-xl font-bold text-[#173D2B]">
                      {operation.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {operation.description}
                    </p>

                  </div>
                );
              })}

            </div>
          </div>
        </section>

        {/* OUR COMMITMENT */}
        <section className="bg-[#F5F8F2] py-16 sm:py-20 lg:py-24">

          <div className="container mx-auto px-5 sm:px-8">

            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

              <div>

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#6A9C67]">
                  Our Promise
                </span>

                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#173D2B] sm:text-4xl">
                  Our Commitment to Better Agriculture
                </h2>

                <p className="mt-5 text-base leading-8 text-muted-foreground">
                  We believe that responsible agricultural practices
                  and a strong commitment to quality are essential
                  for creating a better future.
                </p>

                <div className="mt-8 space-y-5">

                  {commitments.map((item) => (
                    <div key={item} className="flex items-start gap-3">

                      <CheckCircle2
                        size={21}
                        className="mt-0.5 shrink-0 text-[#4B8A55]"
                      />

                      <p className="text-sm leading-7 text-[#405449] sm:text-base">
                        {item}
                      </p>

                    </div>
                  ))}

                </div>

              </div>

              <div className="rounded-2xl bg-[#0B2D20] p-8 text-white sm:p-10 lg:p-12">

                <Leaf
                  size={40}
                  className="text-[#BBDDAD]"
                />

                <h3 className="mt-7 text-2xl font-bold leading-snug sm:text-3xl">
                  Growing Agriculture.
                  <span className="block text-[#BBDDAD]">
                    Raising a Better Future.
                  </span>
                </h3>

                <p className="mt-5 text-sm leading-8 text-white/75">
                  Our commitment goes beyond farming. We strive
                  to contribute to sustainable agricultural
                  development and a better future for Rwanda.
                </p>

                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#C9E5C5] transition-colors hover:text-white"
                >
                  Get in Touch
                  <ArrowRight size={18} />
                </Link>

              </div>

            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">

          <div className="mx-auto max-w-5xl rounded-3xl bg-[#0B2D20] px-6 py-12 text-center sm:px-12 sm:py-16">

            <h2 className="text-2xl font-bold text-white sm:text-4xl">
              Let's Grow a Better Future Together
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
              Interested in our agricultural products or want
              to learn more about our farm? We would love to
              hear from you.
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
                  Browse Products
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
