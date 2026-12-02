import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { buildSEO } from "@/lib/seo";

export const metadata: Metadata = buildSEO({
  title: "Terms and Conditions",
  description: "Terms and conditions of Better Future Farm.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12 lg:py-20">
          <h1 className="text-3xl font-bold text-charcoal mb-8">Terms and Conditions</h1>
          <div className="text-muted-foreground leading-relaxed max-w-xl space-y-4">
            <p>
              Welcome to Better Future Farm. These terms and conditions apply
              to your use of this website and to product enquiries placed
              through WhatsApp.
            </p>
            <h3 className="text-lg font-bold text-charcoal mt-6 mb-2">Orders via WhatsApp</h3>
            <p>
              Placing an order enquiry through this website opens a WhatsApp
              message with your details prefilled. The order is not considered
              confirmed until you press Send in WhatsApp and Better Future Farm
              confirms availability and pricing with you directly.
            </p>
            <h3 className="text-lg font-bold text-charcoal mt-6 mb-2">Pricing</h3>
            <p>
              Prices shown on this website are indicative where provided.
              Final pricing is confirmed by the farm via WhatsApp before any
              payment. No payment is processed on this website.
            </p>
            <h3 className="text-lg font-bold text-charcoal mt-6 mb-2">Availability</h3>
            <p>
              Product availability is subject to change. The farm will confirm
              current availability when you place your enquiry.
            </p>
            <h3 className="text-lg font-bold text-charcoal mt-6 mb-2">Contact</h3>
            <p>
              For questions about these terms, please contact us through the
              Contact page.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
