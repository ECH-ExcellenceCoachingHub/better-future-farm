"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { ChevronRight, HelpCircle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { addToCart } from "@/lib/cart";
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
  const [added, setAdded] = useState(false);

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

  const onAddToCart = (data: z.infer<typeof orderSchema>) => {
    addToCart(product, data.quantity);
    setAdded(true);
    toast.success(`${product.name} added to cart`);
    setTimeout(() => setAdded(false), 2000);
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
        <div className="relative h-[560px] rounded-xl overflow-hidden border border-border shadow-lg">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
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
                className="aspect-square overflow-hidden rounded-lg border border-border cursor-pointer hover:border-brand-forest transition-colors"
              >
                <img src={img} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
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

          <div className="pt-8 flex flex-col sm:flex-row gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleSubmit(onAddToCart)}
              className="flex-1"
              disabled={added}
            >
              {added ? "Added to Cart" : "Add to Cart"}
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-brand-forest text-warm-white hover:bg-brand-fresh transition-colors"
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
    </div>
  );
}

