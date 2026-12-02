"use client";

import { Button } from "@/components/ui/button";
import { getProductOrderUrl } from "@/lib/whatsapp";
import type { Product } from "@/types";

export function QuickOrderButton({ product }: { product: Product }) {
  return (
    <Button
      variant="outline"
      className="w-full text-left gap-2 text-sm"
      onClick={() => {
        const url = getProductOrderUrl(product, 1);
        if (url) window.open(url, "_blank");
      }}
    >
      {product.name}
    </Button>
  );
}
