"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronRight, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCart, clearCart } from "@/lib/cart";
import { CartItemRow } from "@/components/cart/cart-item";
import type { CartItem } from "@/lib/whatsapp";

export function CartClient() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  const refresh = () => setItems(getCart());

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
  }, []);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + (i.product.price || 0) * i.quantity, 0);
  const hasPrices = items.some((i) => i.product.price !== undefined);

  return (
    <div className="flex flex-col">
      <div className="border-b border-border bg-background">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm font-medium text-charcoal hover:text-brand-forest transition-colors">
            <ChevronRight className="size-4 rotate-180" /> Back to shop
          </Link>
          <div className="text-sm text-muted-foreground">
            {count} item{count !== 1 ? "s" : ""}
          </div>
        </div>
      </div>

      <main className="flex-grow">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="mb-12">
            <h1 className="text-3xl font-bold text-charcoal mb-2">Your Cart</h1>
            <p className="text-muted-foreground">
              Review your selection before submitting your order via WhatsApp.
            </p>
          </div>

          {!ready ? (
            <div className="text-center py-24 text-muted-foreground">Loading cart…</div>
          ) : items.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-full bg-border flex items-center justify-center mx-auto mb-4">
                <ShoppingCart className="size-8 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-bold text-charcoal mb-2">Your cart is empty</h2>
              <p className="text-muted-foreground max-w-xs mx-auto">
                Add products from our catalogue to get started.
              </p>
              <div className="mt-10">
                <Button asChild>
                  <Link href="/products">Browse Products</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
              <div className="lg:col-span-8 space-y-8">
                {items.map((item) => (
                  <CartItemRow key={item.product.id} item={item} onChange={refresh} />
                ))}
              </div>
              <div className="lg:col-span-4">
                <div className="rounded-xl border border-border bg-white p-8 space-y-8 sticky top-24">
                  <div>
                    <h2 className="text-lg font-bold text-charcoal mb-3">Order Summary</h2>
                    <p className="text-sm text-muted-foreground">
                      {count} item{count !== 1 ? "s" : ""}
                    </p>
                  </div>
                  <div className="border-t border-border pt-6 space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium text-charcoal">
                        {hasPrices ? `RWF ${subtotal.toLocaleString()}` : "Price confirmed via WhatsApp"}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Final pricing will be confirmed by the farm via WhatsApp before payment.
                    </p>
                  </div>
                  <div className="pt-6 border-t border-border space-y-4">
                    <Button
                      asChild
                      className="w-full py-3.5 text-lg bg-brand-forest text-warm-white hover:bg-brand-fresh transition-colors"
                    >
                      <Link href="/checkout">Proceed to Checkout</Link>
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        clearCart();
                        setItems([]);
                      }}
                      className="w-full py-3 text-sm text-brand-forest border-brand-forest hover:bg-brand-forest hover:text-warm-white"
                    >
                      Clear Cart
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
