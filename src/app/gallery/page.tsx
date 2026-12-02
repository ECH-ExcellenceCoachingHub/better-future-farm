import { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SectionHeader } from "@/components/common/section-header";
import { GalleryClient } from "@/components/common/gallery-client";
import { buildSEO } from "@/lib/seo";

export const metadata: Metadata = buildSEO({
  title: "Gallery",
  description:
    "Explore photos of our poultry, pigs, crops, farm facilities and activities at Better Future Farm in Rwanda.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <section className="section">
          <div className="container mx-auto px-4">
            <SectionHeader
              title="Farm Gallery"
              eyebrow="Better Future Farm"
              description="A look at our poultry, pigs, crops, farm facilities and daily activities."
            />
            <GalleryClient />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
