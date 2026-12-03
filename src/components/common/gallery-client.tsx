
"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ArrowLeft,
  ArrowRight,
  Search,
  Images,
} from "lucide-react";
import Image from "next/image";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { galleryImages, galleryCategories } from "@/data/gallery";

export function GalleryClient() {
  const [category, setCategory] = useState("All");
  const [open, setOpen] = useState(false);
  const [selected, setSelected] =
    useState<(typeof galleryImages)[0] | null>(null);

  const filtered =
    category === "All"
      ? galleryImages
      : galleryImages.filter((g) => g.category === category);

  const openLightbox = useCallback(
    (img: (typeof galleryImages)[0]) => {
      setSelected(img);
      setOpen(true);
    },
    []
  );

  const currentIndex = selected
    ? filtered.findIndex((g) => g.id === selected.id)
    : -1;

  const nextImage = useCallback(() => {
    if (!selected || filtered.length < 2) return;

    const index = filtered.findIndex((g) => g.id === selected.id);
    setSelected(filtered[(index + 1) % filtered.length]);
  }, [selected, filtered]);

  const prevImage = useCallback(() => {
    if (!selected || filtered.length < 2) return;

    const index = filtered.findIndex((g) => g.id === selected.id);
    setSelected(filtered[(index - 1 + filtered.length) % filtered.length]);
  }, [selected, filtered]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, nextImage, prevImage]);

  return (
    <>
      <section className="w-full">

        {/* Gallery filters */}
        <div className="flex flex-col items-center mb-10 sm:mb-14">

          <div className="flex items-center gap-2 text-brand-forest mb-5">
            <span className="h-px w-8 bg-brand-forest/40" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Explore Our Gallery
            </span>
            <span className="h-px w-8 bg-brand-forest/40" />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {galleryCategories.map((cat) => {
              const active = category === cat;

              return (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                    active
                      ? "bg-brand-forest text-white border-brand-forest shadow-md shadow-brand-forest/15"
                      : "bg-white text-muted-foreground border-border hover:border-brand-forest/50 hover:text-brand-forest hover:bg-brand-warm/50"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-muted-foreground mt-5">
            Showing {filtered.length} {filtered.length === 1 ? "photo" : "photos"}
          </p>
        </div>

        {/* Gallery grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5"
            >
              {filtered.map((image, index) => (
                <motion.button
                  key={image.id}
                  onClick={() => openLightbox(image)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(index * 0.04, 0.4),
                  }}
                  className="group relative w-full aspect-[4/3] overflow-hidden rounded-xl bg-muted text-left border border-black/5 shadow-sm hover:shadow-xl hover:shadow-black/10 transition-all duration-500"
                >
                  <Image
                    src={image.image}
                    alt={image.alt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300" />

                  {/* View icon */}
                  <div className="absolute top-4 right-4 size-10 rounded-full bg-white/95 text-brand-forest flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300">
                    <Search className="size-4" />
                  </div>

                  {/* Image details */}
                  <div className="absolute inset-x-0 bottom-0 p-5 translate-y-1 sm:translate-y-3 sm:group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block text-[10px] uppercase tracking-widest font-semibold text-white/80 mb-2">
                      {image.category}
                    </span>

                    <h3 className="text-white font-semibold text-lg leading-tight">
                      {image.title}
                    </h3>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <Images className="size-12 text-muted-foreground/40 mb-4" />
              <h3 className="text-lg font-semibold text-brand-charcoal">
                No images found
              </h3>
              <p className="text-sm text-muted-foreground mt-2">
                There are currently no photos in this category.
              </p>
              <button
                onClick={() => setCategory("All")}
                className="mt-5 text-sm font-semibold text-brand-forest hover:underline"
              >
                View all photos
              </button>
            </div>
          )}
        </AnimatePresence>
      </section>

      {/* Premium image lightbox */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="fixed inset-0 z-[100] w-screen h-[100dvh] max-w-none translate-x-0 translate-y-0 left-0 top-0 rounded-none border-0 bg-black/95 p-0 shadow-none flex flex-col items-center justify-center outline-none"
        >
          {selected && (
            <>
              {/* Top bar */}
              <div className="absolute top-0 inset-x-0 z-30 flex items-center justify-between px-5 sm:px-8 py-5 bg-gradient-to-b from-black/70 to-transparent">
                <div className="text-white">
                  <p className="text-sm font-semibold">
                    {selected.title}
                  </p>
                  <p className="text-xs text-white/50 mt-1">
                    {selected.category}
                  </p>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="size-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
                  aria-label="Close gallery"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Previous */}
              {filtered.length > 1 && (
                <button
                  onClick={prevImage}
                  className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-30 size-11 sm:size-12 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Previous image"
                >
                  <ArrowLeft className="size-5" />
                </button>
              )}

              {/* Main image */}
              <div className="relative w-full h-full flex flex-col items-center justify-center px-4 sm:px-24 pt-20 pb-28">
                <div className="relative w-full max-w-6xl h-full max-h-[70vh]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selected.id}
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={selected.image}
                        alt={selected.alt}
                        fill
                        priority
                        className="object-contain"
                        sizes="100vw"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Description */}
                <div className="absolute bottom-7 left-4 right-4 text-center">
                  <p className="text-sm text-white/65 max-w-xl mx-auto leading-relaxed line-clamp-2">
                    {selected.description || selected.alt}
                  </p>

                  <p className="text-xs text-white/40 mt-3">
                    {currentIndex + 1} / {filtered.length}
                  </p>
                </div>
              </div>

              {/* Next */}
              {filtered.length > 1 && (
                <button
                  onClick={nextImage}
                  className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-30 size-11 sm:size-12 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
                  aria-label="Next image"
                >
                  <ArrowRight className="size-5" />
                </button>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
