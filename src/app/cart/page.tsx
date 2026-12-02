import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartClient } from "@/components/common/cart-client";
import { buildSEO } from "@/lib/seo";

export const metadata: Metadata = buildSEO({
  title: "Your Cart",
  description: "Review your selected products before submitting your order via WhatsApp.",
  path: "/cart",
});

export default function CartPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <CartClient />
      </main>
      <Footer />
    </div>
  );
}
