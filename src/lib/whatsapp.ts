import type { Product } from "@/types";
import { siteConfig } from "@/config/site";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderDetails {
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  location: string;
  fulfilment: "delivery" | "collection";
  notes: string;
}

export function getWhatsAppNumber(): string {
  return siteConfig.whatsapp || "250XXXXXXXXX";
}

export function formatOrderMessage(order: OrderDetails): string {
  const number = getWhatsAppNumber();

  const lines: string[] = [];
  lines.push(`Hello ${siteConfig.name},`);
  lines.push("");
  lines.push("I would like to place an order.");
  lines.push("");
  lines.push("ORDER DETAILS:");

  for (const item of order.items) {
    const unit = item.product.unit ? ` ${item.product.unit}` : "";
    lines.push(
      `- ${item.product.name}: ${item.quantity}${unit}`,
    );
  }

  lines.push("");
  lines.push("CUSTOMER INFORMATION:");
  lines.push(`Name: ${order.customerName}`);
  lines.push(`Phone: ${order.customerPhone}`);
  lines.push(`Location: ${order.location}`);
  lines.push(
    `Fulfilment: ${
      order.fulfilment === "delivery" ? "Delivery" : "Farm collection"
    }`,
  );

  if (order.notes.trim()) {
    lines.push("");
    lines.push("Additional Notes:");
    lines.push(order.notes);
  }

  lines.push("");
  lines.push(
    "Please confirm product availability and pricing through WhatsApp.",
  );
  lines.push("");
  lines.push("Thank you.");

  return lines.join("\n");
}

export function getWhatsAppUrl(text: string): string {
  const number = getWhatsAppNumber();
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${number}?text=${encoded}`;
}

export function getProductOrderUrl(
  product: Product,
  quantity: number,
  customerName?: string,
): string {
  const unit = product.unit ? ` ${product.unit}` : "";
  let text = `Hello ${siteConfig.name},\n\nI would like to order:\n- ${product.name}: ${quantity}${unit}\n\n`;
  if (customerName) {
    text += `Name: ${customerName}\n`;
  }
  text += `\nPlease confirm availability and pricing. Thank you.`;
  return getWhatsAppUrl(text);
}

export function getGeneralEnquiryUrl(message?: string): string {
  const text = message
    ? message
    : `Hello ${siteConfig.name},\n\nI am interested in your products and would like more information. Thank you.`;
  return getWhatsAppUrl(text);
}
