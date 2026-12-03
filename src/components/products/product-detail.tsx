"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import {
  ChevronRight,
  HelpCircle,
  ArrowLeft,
  ArrowRight,
  X,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { getProductOrderUrl } from "@/lib/whatsapp";
import type { Product } from "@/types";

const orderSchema = z.object({
  quantity: z.coerce.number().int().min(1, "Quantity must be at least 1"),
  customerName: z.string().min(2, "Please enter your full name"),
  customerPhone: z
    .string()
    .min(8, "Please enter a valid phone number"),
  location: z.string().min(3, "Please enter your location"),
  fulfilment: z.enum(["delivery", "collection"]),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof orderSchema>;

export function ProductDetail({ product }: { product: Product }) {

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(orderSchema) as any,
    defaultValues: {
      quantity: 1,
      customerName: "",
      customerPhone: "",
      location: "",
      fulfilment: "delivery",
      notes: "",
    } as FormValues,
  });

  const quantity = watch("quantity");
  const unit = product.unit || "unit";
  const unitLabel = quantity === 1 ? unit : unit + "s";

  const galleryImages = [product.image, ...(product.gallery || [])];
  const [selectedImage, setSelectedImage] = useState<string>(product.image);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const isActive = (src: string) => src === selectedImage;

  const handleThumbnailClick = (src: string) => {
    setSelectedImage(src);
  };

  const openLightbox = () => setLightboxOpen(true);

  const currentIndex = galleryImages.indexOf(selectedImage);
  const prevImage = () => {
    setSelectedImage(galleryImages[(currentIndex - 1 + galleryImages.length) % galleryImages.length]);
  };
  const nextImage = () => {
    setSelectedImage(galleryImages[(currentIndex + 1) % galleryImages.length]);
  };

  const onOrderWhatsApp = (data: z.infer<typeof orderSchema>) => {
    const url = getProductOrderUrl(product, data.quantity, data.customerName);
    if (url) {
      window.open(url, "_blank");
      toast.info("WhatsApp opened to send your order enquiry");
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
      {/* Gallery */}
      <div className="lg:col-span-5 space-y-8">
        <div
          className="relative h-[560px] rounded-xl overflow-hidden border border-border shadow-lg cursor-pointer group"
          onClick={openLightbox}
        >
          <Image
            src={selectedImage}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
            <Search className="size-6 text-white" />
          </div>
          {product.availability && product.availability !== "in_stock" && (
            <span className="absolute top-4 right-4 px-3 py-1.5 rounded bg-brand-charcoal text-warm-white text-sm font-medium">
              {product.availability.replace("_", " ").toUpperCase()}
            </span>
          )}
        </div>
        {(product.gallery || []).length > 1 && (
          <div className="grid grid-cols-3 gap-4">
            {(product.gallery || []).slice(0, 3).map((img, i) => (
              <div
                key={i}
                onClick={() => handleThumbnailClick(img)}
                className={`aspect-square overflow-hidden rounded-lg border cursor-pointer transition-all duration-200 ${
                  isActive(img)
                    ? "border-brand-forest ring-2 ring-brand-forest/50 shadow-[0_0_0_2px_rgba(34,78,53,0.2)]"
                    : "border-border hover:border-brand-forest"
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} ${i + 1}`}
                  className={`w-full h-full object-cover ${
                    isActive(img) ? "opacity-70" : "opacity-100 hover:opacity-80"
                  }`}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div className="lg:col-span-7">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-5 mb-8">
          <div>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider text-brand-fresh bg-brand-fresh/10">
              {product.category}
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-charcoal tracking-tight mt-2 mb-4">
              {product.name}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded border border-border text-sm font-medium text-muted-foreground">
              {product.availability?.replace("_", " ").toUpperCase() ||
                "IN STOCK"}
            </span>
          </div>
        </div>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl">
          {product.description}
        </p>

        <form onSubmit={handleSubmit(onOrderWhatsApp)} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <Label className="font-medium text-charcoal">Quantity</Label>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  {...register("quantity")}
                  className="w-full px-4 py-2.5 rounded-lg border border-input bg-background text-charcoal focus:outline-none focus:ring-2 focus:ring-brand-forest"
                />
                {errors.quantity && (
                  <span className="text-xs text-destructive mt-1">
                    {errors.quantity.message}
                  </span>
                )}
              </div>
              <span className="text-xs text-muted-foreground">
                {unit} / {unitLabel}
              </span>
            </div>

            <div className="space-y-4">
              <Label className="font-medium text-charcoal">
                Fulfilment Method
              </Label>
              <Select
                {...register("fulfilment")}
                defaultValue="delivery"
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="delivery">Delivery</SelectItem>
                  <SelectItem value="collection">Farm Collection</SelectItem>
                </SelectContent>
              </Select>
              {errors.fulfilment && (
                <span className="text-xs text-destructive mt-1">
                  {errors.fulfilment.message}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <Label className="font-medium text-charcoal">Your Full Name</Label>
            <Input
              {...register("customerName")}
              placeholder="e.g. Jane Umuhoza"
              className="rounded-lg"
            />
            {errors.customerName && (
              <span className="text-xs text-destructive">
                {errors.customerName.message}
              </span>
            )}
          </div>

          <div className="space-y-4">
            <Label className="font-medium text-charcoal">Phone Number</Label>
            <Input
              {...register("customerPhone")}
              placeholder="e.g. 0788123456"
              className="rounded-lg"
            />
            {errors.customerPhone && (
              <span className="text-xs text-destructive">
                {errors.customerPhone.message}
              </span>
            )}
          </div>

          <div className="space-y-4">
            <Label className="font-medium text-charcoal">Location</Label>
            <Input
              {...register("location")}
              placeholder="e.g. Kigali, Nyarugenge"
              className="rounded-lg"
            />
            {errors.location && (
              <span className="text-xs text-destructive">
                {errors.location.message}
              </span>
            )}
          </div>

          <div className="space-y-4">
            <Label className="font-medium text-charcoal">Additional Notes</Label>
            <Input
              {...register("notes")}
              placeholder="Any special instructions…"
              className="rounded-lg"
            />
          </div>

          <div className="pt-8">
            <Button
              type="submit"
              className="w-full bg-brand-forest text-warm-white hover:bg-brand-fresh transition-colors py-3 text-lg"
            >
              Order via WhatsApp <ChevronRight className="size-4 ml-1" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-6 flex items-center gap-1">
            <HelpCircle className="size-3.5" />
            Opening WhatsApp prepares your message. You must press Send in
            WhatsApp to submit the enquiry.
          </p>
        </form>

        <div className="mt-12 rounded-xl border border-border bg-warm-white p-8">
          <h3 className="text-lg font-bold text-charcoal mb-4">Related Products</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Explore other products from this category.
          </p>
        </div>
      </div>

      {/* Image zoom lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          className="fixed inset-0 z-[100] w-screen h-[100dvh] max-w-none translate-x-0 translate-y-0 left-0 top-0 rounded-none border-0 bg-black/95 p-0 shadow-none flex flex-col items-center justify-center outline-none"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 z-40 size-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close zoom"
          >
            <X className="size-5" />
          </button>

          {galleryImages.length > 1 && (
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-40 size-11 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Previous image"
            >
              <ArrowLeft className="size-5" />
            </button>
          )}

          <div className="relative w-full max-w-4xl h-full max-h-[85vh] flex items-center justify-center px-4">
            <Image
              src={selectedImage}
              alt={`${product.name} zoom`}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          {galleryImages.length > 1 && (
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-40 size-11 rounded-full bg-white/10 text-white hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Next image"
            >
              <ArrowRight className="size-5" />
            </button>
          )}

          <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-4 text-white/70 text-sm">
            <span>{currentIndex + 1}</span>
            <span>/</span>
            <span>{galleryImages.length}</span>
            <span className="h-px w-4 bg-white/30" />
            <span className="flex items-center gap-1 text-xs">
              <Search className="size-3.5" /> Click &amp; drag to pan
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

