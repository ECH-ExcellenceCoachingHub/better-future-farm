"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckoutClient } from "@/components/common/checkout-client";
import { getCart, cartSubtotal } from "@/lib/cart";
import type { CartItem } from "@/lib/whatsapp";

export function CheckoutView() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(getCart());
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
  }, []);

  if (!ready) {
    return (
      <div className="container mx-auto px-4 py-16 lg:py-24 text-center text-muted-foreground">
        Loading checkout…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 lg:py-24 flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-xl font-bold text-charcoal mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Add products before checking out.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-forest hover:text-brand-fresh transition-colors"
          >
            Browse Products <span className="size-3.5">→</span>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = cartSubtotal();
  const hasPrices = items.some((i) => i.product.price !== undefined);

  return (
    <>
      <div className="border-b border-border bg-background">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/cart"
            className="text-sm font-medium text-charcoal hover:text-brand-forest transition-colors"
          >
            <span className="size-4 mr-2">←</span> Back to cart
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16 lg:py-24">
        <h1 className="text-3xl font-bold text-charcoal mb-2">Checkout</h1>
        <p className="text-muted-foreground mb-12">
          Review your order and submit it through WhatsApp.
        </p>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-8">
            <CheckoutClient items={items} />
          </div>
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-border bg-white p-8 space-y-8 sticky top-24">
              <h2 className="text-lg font-bold text-charcoal mb-3">Order Summary</h2>
              <div className="border-y border-border py-6 space-y-4">
                {items.map((item) => {
                  const { product } = item;
                  const unit = product.unit || "unit";
                  return (
                    <div key={product.id} className="flex justify-between text-sm">
                      <div>
                        <p className="font-medium text-charcoal">{product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.quantity} {unit}
                          {item.quantity > 1 ? "s" : ""}
                        </p>
                      </div>
                      <span className="font-medium text-charcoal">
                        {product.price !== undefined
                          ? `RWF ${(product.price * item.quantity).toLocaleString()}`
                          : "on request"}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-between pt-6 border-t border-border font-bold text-charcoal">
                <span>Total</span>
                <span>
                  {hasPrices ? `RWF ${subtotal.toLocaleString()}` : "Confirmed via WhatsApp"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Final pricing is confirmed by the farm via WhatsApp before payment. No payment is
                processed on this website.
              </p>
              <p className="text-xs text-muted-foreground mt-4">
                Reference generated when you submit via WhatsApp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
