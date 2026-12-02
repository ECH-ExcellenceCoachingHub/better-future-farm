import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { buildSEO } from "@/lib/seo";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildSEO({
  title: "Privacy Policy",
  description: "Privacy policy of Better Future Farm.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12 lg:py-20">
          <h1 className="text-3xl font-bold text-charcoal mb-8">Privacy Policy</h1>
          <div className="text-muted-foreground leading-relaxed max-w-xl space-y-4">
            <p>
              This privacy policy explains how Better Future Farm handles
              information you provide when you contact us or place an order
              enquiry through this website.
            </p>
            <h3 className="text-lg font-bold text-charcoal mt-6 mb-2">No Information Stored</h3>
            <p>
              This website does not store your personal information on a
              server. When you submit a contact form or order enquiry, your
              message is prepared in WhatsApp and sent directly by you. We do
              not maintain a database of customer information.
            </p>
            <h3 className="text-lg font-bold text-charcoal mt-6 mb-2">WhatsApp</h3>
            <p>
              Messages sent through WhatsApp are governed by WhatsApp&rsquo;s
              own privacy policy. Better Future Farm receives your message
              directly through WhatsApp.
            </p>
            <h3 className="text-lg font-bold text-charcoal mt-6 mb-2">Contact</h3>
            <p>
              If you have questions about this privacy policy, please contact
              us through the Contact page.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
