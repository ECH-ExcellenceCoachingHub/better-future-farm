"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { clearCart } from "@/lib/cart";
import { type CartItem, type OrderDetails } from "@/lib/whatsapp";
import { formatOrderMessage, getWhatsAppUrl } from "@/lib/whatsapp";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  location: z.string().min(3, "Please enter your location or address"),
  fulfilment: z.enum(["delivery", "collection"]),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof checkoutSchema>;

function orderReference() {
  const date = new Date();
  const yyyymmdd = date.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `BFF-${yyyymmdd}-${rand}`;
}

export interface CheckoutClientProps {
  items: CartItem[];
}

export function CheckoutClient({ items }: CheckoutClientProps) {
  const ref = orderReference();
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    // zod v4 resolver typing is incompatible with react-hook-form's strict
    // Resolver type; cast is required for now.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(checkoutSchema) as any,
    defaultValues: {
      fullName: "",
      phone: "",
      location: "",
      fulfilment: "delivery",
      notes: "",
    } as FormValues,
  });

  const onSubmit = (data: FormValues) => {
    setSending(true);
    const order: OrderDetails = {
      items,
      customerName: data.fullName,
      customerPhone: data.phone,
      location: data.location,
      fulfilment: data.fulfilment,
      notes: data.notes ?? "",
    };
    const message = formatOrderMessage(order);
    const url = getWhatsAppUrl(message);
    if (url) {
      window.open(url, "_blank");
      clearCart();
      setSubmitted(true);
    }
    setSending(false);
  };

  if (submitted) {
    return (
      <div className="text-center max-w-md">
        <div className="w-16 h-16 rounded-full bg-brand-fresh/10 flex items-center justify-center mx-auto mb-6">
          <svg className="size-10 text-brand-fresh" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-charcoal mb-3">Order Prepared</h1>
        <p className="text-muted-foreground mb-6">
          Your order reference is{" "}
          <span className="font-mono font-bold text-brand-forest">{ref}</span>.
        </p>
        <p className="text-muted-foreground mb-8">
          WhatsApp has opened with your order message. Please press{" "}
          <span className="font-medium">Send</span> in WhatsApp to submit the
          order to Better Future Farm.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <h2 className="text-lg font-bold text-charcoal mb-4">Your Details</h2>

      <div className="space-y-3">
        <Label className="font-medium text-charcoal">Full Name</Label>
        <Input
          {...register("fullName")}
          placeholder="e.g. Jane Umuhoza"
          className="rounded-lg"
        />
        {errors.fullName && (
          <span className="text-xs text-destructive">{errors.fullName.message}</span>
        )}
      </div>

      <div className="space-y-3">
        <Label className="font-medium text-charcoal">Phone Number</Label>
        <Input
          {...register("phone")}
          placeholder="e.g. 0788123456"
          className="rounded-lg"
        />
        {errors.phone && (
          <span className="text-xs text-destructive">{errors.phone.message}</span>
        )}
      </div>

      <div className="space-y-3">
        <Label className="font-medium text-charcoal">
          Location or Delivery Address
        </Label>
        <Input
          {...register("location")}
          placeholder="e.g. Kigali, Nyarugenge"
          className="rounded-lg"
        />
        {errors.location && (
          <span className="text-xs text-destructive">{errors.location.message}</span>
        )}
      </div>

      <div className="space-y-3">
        <Label className="font-medium text-charcoal">Fulfilment Method</Label>
        <Select {...register("fulfilment")} defaultValue="delivery">
          <SelectTrigger className="w-full rounded-lg">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="delivery">Delivery</SelectItem>
            <SelectItem value="collection">Farm Collection</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <Label className="font-medium text-charcoal">Additional Notes</Label>
        <Input
          {...register("notes")}
          placeholder="Any special instructions…"
          className="rounded-lg"
        />
      </div>

      <Button
        type="submit"
        disabled={sending}
        className="w-full py-3.5 text-lg bg-brand-forest text-warm-white hover:bg-brand-fresh transition-colors disabled:opacity-60"
      >
        {sending ? "Preparing WhatsApp…" : "Submit Order via WhatsApp"}
      </Button>

      <p className="text-xs text-muted-foreground mt-4 flex items-center gap-1">
        WhatsApp will open with your order prefilled. Press Send in WhatsApp to
        submit it. The farm will confirm pricing and availability with you
        directly.
      </p>
    </form>
  );
}
