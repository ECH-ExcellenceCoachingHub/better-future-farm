import { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/common/contact-form";
import { getGeneralEnquiryUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/config/site";
import { buildSEO } from "@/lib/seo";
import { Phone, Mail, MapPin } from "lucide-react";

function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="#128C7E"
      className="size-5"
      aria-hidden="true"
    >
      <path d="M21 2.5c-3.96 0-7.69 1.63-10.36 4.52-.07.07-.12.2-.12.33v.01c0 3.39 2.62 6.54 6.54 6.54.32 0 .64-.02.94-.08.04.01.09.02.14.02.1 0 .21-.02.31-.04 2.2-.43 4.32-1.64 5.69-3.51.24-.33.47-.78.29-1.25-.34-1.11-1.27-2.01-2.47-2.47-.47-.18-.92-.05-1.25.29-1.87 1.37-3.08 3.49-3.51 5.69-.02.1-.03.21-.04.31 0 .05.02.11.02.14.06.31-.08.62-.08.94 0 3.92 3.15 6.54 6.54 6.54q.255.002.51-.006c3.39 0 6.54-2.62 6.54-6.54v-.01c0-.14-.05-.26-.12-.33-2.67-2.89-6.4-4.52-10.36-4.52" />
    </svg>
  );
}

export const metadata: Metadata = buildSEO({
  title: "Contact Us",
  description:
    "Get in touch with Better Future Farm. Phone, WhatsApp, email and farm location in Rwanda.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="flex flex-col">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-12 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 space-y-10">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-brand-fresh uppercase mb-4">
                  Get in Touch
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-charcoal tracking-tight leading-tight mb-6">
                  Contact Better Future Farm
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Have questions about our products, want to place an order or
                  arrange a farm visit? We would love to hear from you.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Phone,
                    title: "Phone",
                    value: siteConfig.phone || "Contact us",
                    href: siteConfig.phone ? `tel:${siteConfig.phone}` : undefined,
                  },
                  {
                    icon: WhatsAppIcon,
                    title: "WhatsApp",
                    value: siteConfig.whatsapp || "Message us",
                    href: getGeneralEnquiryUrl(),
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    value: siteConfig.email || "info@betterfuturefarm.rw",
                    href: siteConfig.email ? `mailto:${siteConfig.email}` : undefined,
                  },
                  {
                    icon: MapPin,
                    title: "Farm Location",
                    value: siteConfig.address || "Rwanda",
                    href: undefined,
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="mt-0.5 p-2.5 rounded-lg bg-brand-fresh/10 text-brand-fresh shrink-0">
                      <item.icon className="size-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-charcoal">{item.title}</h3>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-muted-foreground hover:text-brand-forest transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-muted-foreground">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border bg-white p-10 lg:p-12 shadow-xl">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
