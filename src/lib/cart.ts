import type { Product } from "@/types";
import type { CartItem } from "@/lib/whatsapp";

const STORAGE_KEY = "bff_cart";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart:change"));
}

export function addToCart(product: Product, quantity = 1): CartItem[] {
  const items = getCart();
  const existing = items.find((i) => i.product.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    items.push({ product, quantity });
  }
  saveCart(items);
  return items;
}

export function updateQuantity(productId: string, quantity: number): CartItem[] {
  const items = getCart();
  const item = items.find((i) => i.product.id === productId);
  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    item.quantity = quantity;
  }
  saveCart(items);
  return items;
}

export function removeFromCart(productId: string): CartItem[] {
  const items = getCart().filter((i) => i.product.id !== productId);
  saveCart(items);
  return items;
}

export function clearCart(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event("cart:change"));
}

export function cartItemCount(): number {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}

export function cartSubtotal(): number {
  return getCart().reduce(
    (sum, i) => sum + (i.product.price || 0) * i.quantity,
    0,
  );
}

export function isInCart(productId: string): boolean {
  return getCart().some((i) => i.product.id === productId);
}

export function cartQuantity(productId: string): number {
  const item = getCart().find((i) => i.product.id === productId);
  return item ? item.quantity : 0;
}
