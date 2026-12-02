"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type CartItem } from "@/lib/whatsapp";
import { formatPrice } from "@/lib/utils";
import { updateQuantity, removeFromCart } from "@/lib/cart";

export function CartItemRow({
  item,
  onChange,
}: {
  item: CartItem;
  onChange: () => void;
}) {
  const { product } = item;
  const unit = product.unit || "unit";
  const priceLabel =
    product.price !== undefined ? formatPrice(product.price) : "Price on request";

  return (
    <div className="flex items-center gap-4 py-5 border-b border-border last:border-0">
      <div className="relative w-20 h-20 flex-shrink-0 overflow-hidden rounded-lg border border-border">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="80px"
          loading="lazy"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-baseline mb-1">
          <Link
            href={`/products/${product.slug}`}
            className="text-base font-bold text-charcoal hover:text-brand-forest transition-colors"
          >
            {product.name}
          </Link>
          <span className="text-sm font-medium text-charcoal">{priceLabel}</span>
        </div>
        <p className="text-xs text-muted-foreground mb-2">
          {product.category} • {unit}
          {item.quantity > 1 ? "s" : ""}
        </p>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="w-8 h-9 p-0"
            onClick={() => {
              updateQuantity(product.id, item.quantity - 1);
              onChange();
            }}
          >
            <Minus className="size-4" />
          </Button>
          <Input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) => {
              const v = Number(e.target.value);
              if (!isNaN(v) && v >= 1) {
                updateQuantity(product.id, v);
                onChange();
              }
            }}
            className="w-10 h-9 text-center text-sm"
          />
          <Button
            variant="outline"
            size="sm"
            className="w-8 h-9 p-0"
            onClick={() => {
              updateQuantity(product.id, item.quantity + 1);
              onChange();
            }}
          >
            <Plus className="size-4" />
          </Button>
          <Button
            variant="destructive"
            size="sm"
            className="w-8 h-9 p-0 text-destructive hover:bg-destructive/10"
            onClick={() => {
              removeFromCart(product.id);
              onChange();
            }}
            aria-label={`Remove ${product.name}`}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
