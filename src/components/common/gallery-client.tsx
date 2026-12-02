"use client";

import { useState, useCallback } from "react";
import { X, ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { galleryImages, galleryCategories } from "@/data/gallery";

export function GalleryClient() {
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<typeof galleryImages[0] | null>(null);

  const filtered = category === "All"
    ? galleryImages
    : galleryImages.filter((g) => g.category === category);

  const openLightbox = useCallback((img: typeof galleryImages[0]) => {
    setSelected(img);
    setOpen(true);
  }, []);

  const nextImage = () => {
    if (!selected) return;
    const idx = galleryImages.findIndex((g) => g.id === selected.id);
    const next = galleryImages[(idx + 1) % galleryImages.length];
    setSelected(next);
  };

  const prevImage = () => {
    if (!selected) return;
    const idx = galleryImages.findIndex((g) => g.id === selected.id);
    const prev = galleryImages[(idx - 1 + galleryImages.length) % galleryImages.length];
    setSelected(prev);
  };

  return (
    <>
      <div className="flex flex-wrap gap-3 mb-10">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
              category === cat
                ? "bg-brand-forest border-brand-forest text-warm-white"
                : "border-border text-muted-foreground hover:bg-brand-warm hover:text-brand-forest hover:border-brand-forest/50"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((image) => (
          <button
            key={image.id}
            onClick={() => openLightbox(image)}
            className="group relative h-64 overflow-hidden rounded-lg border border-border"
          >
            <Image
              src={image.image}
              alt={image.alt}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 25vw"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <div className="flex items-center gap-2 bg-white/90 px-3 py-1.5 rounded-lg text-brand-charcoal text-sm font-medium">
                <Search className="size-4" />
                View
              </div>
            </div>
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-20 text-muted-foreground">
            No images in this category.
          </div>
        )}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 sm:p-8 outline-none"
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors hidden sm:block"
            aria-label="Previous"
          >
            <ArrowRight className="size-5 rotate-180" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors hidden sm:block"
            aria-label="Next"
          >
            <ArrowRight className="size-5" />
          </button>
          {selected && (
            <div className="relative max-w-4xl max-h-[85vh] flex flex-col items-center">
              <Image
                src={selected.image}
                alt={selected.alt}
                className="max-w-full max-h-[70vh] object-contain rounded-lg border border-white/20 shadow-2xl"
                sizes="90vw"
              />
              <div className="mt-6 text-center w-full max-w-lg">
                <h3 className="text-2xl font-bold text-warm-white mb-3">
                  {selected.title}
                </h3>
                <p className="text-white/70 text-sm mb-4">
                  {selected.category}
                </p>
                <p className="text-white/60 text-sm leading-relaxed">
                  {selected.description || selected.alt}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
