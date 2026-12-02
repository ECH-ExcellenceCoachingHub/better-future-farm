import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CheckoutView } from "@/components/common/checkout-view";
import { buildSEO } from "@/lib/seo";

export const metadata: Metadata = buildSEO({
  title: "Checkout",
  description: "Review your order and submit it via WhatsApp.",
  path: "/checkout",
});

export default function CheckoutPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <CheckoutView />
      </main>
      <Footer />
    </div>
  );
}
