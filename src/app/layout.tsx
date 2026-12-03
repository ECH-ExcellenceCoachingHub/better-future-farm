import type { Metadata } from "next";
import { Inter, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { FloatingWhatsApp } from "@/components/common/floating-whatsapp";
import { jsonLdOrganization } from "@/lib/seo";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const serif = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://betterfuturefarm.rw"),
  title: {
    template: "%s | Better Future Farm",
    default: "Better Future Farm",
  },
  description:
    "Better Future Farm is a Rwandan agricultural enterprise specializing in poultry and pig farming, alongside crop production. Committed to quality, innovation and sustainable agriculture.",
  keywords: [
    "Better Future Farm",
    "poultry farming Rwanda",
    "pig farming Rwanda",
    "crop farming Rwanda",
    "fresh eggs Rwanda",
    "live chickens Rwanda",
    "piglets Rwanda",
    "agriculture Rwanda",
  ],
  authors: [{ name: "Better Future Farm" }],
  icons: [
    {
      rel: "icon",
      type: "image/svg+xml",
      url: "/favicon.svg",
    },
    {
      rel: "icon",
      type: "image/x-icon",
      url: "/favicon.ico",
    },
  ],
  openGraph: {
    siteName: "Better Future Farm",
    title: "Better Future Farm - Growing Agriculture. Raising a Better Future.",
    description:
      "A Rwandan agricultural enterprise specializing in poultry and pig farming, alongside crop production.",
    type: "website",
    locale: "en_RW",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${serif.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdOrganization()),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col text-charcoal bg-warm-white">
        {children}
        <FloatingWhatsApp />
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
