
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Clock3,
  Globe,
  Mail,
  MapPin,
  Phone,
  Sprout,
  Send,
  MessageCircle,
  ChevronRight,
  Leaf,
} from "lucide-react";
import { siteConfig } from "@/config/site";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact Us", href: "/contact" },
];

const farmingLinks = [
  { label: "Poultry Farming", href: "/farming/poultry" },
  { label: "Pig Farming", href: "/farming/pig-farming" },
  { label: "Crop Farming", href: "/farming/crop-farming" },
  { label: "Other Activities", href: "/farming/other-activities" },
  { label: "Our Farming Approach", href: "/farming" },
];

const socialLinks = [
  {
    label: "Facebook",
    href: siteConfig.social?.facebook,
    icon: Globe,
  },
  {
    label: "Instagram",
    href: siteConfig.social?.instagram,
    icon: Camera,
  },
  {
    label: "Twitter",
    href: siteConfig.social?.twitter,
    icon: Send,
  },
  {
    label: "WhatsApp",
    href: siteConfig.social?.whatsapp,
    icon: MessageCircle,
  },
].filter((item) => item.href);

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-white">
      {children}
    </h3>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group flex w-fit items-center gap-2 text-sm text-white transition-colors duration-200 hover:text-[#B9D9B9]"
    >
      <ChevronRight
        size={13}
        className="text-white transition-transform duration-200 group-hover:translate-x-1"
      />
      <span>{children}</span>
    </Link>
  );
}

export function Footer() {
  const [currentYear, setCurrentYear] = useState(2024);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative overflow-hidden section-forest">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/[0.04]" />
        <div className="absolute -right-20 -top-20 h-[340px] w-[340px] rounded-full border border-white/[0.04]" />
        <div className="absolute -bottom-48 -left-32 h-[420px] w-[420px] rounded-full bg-[#2F754D]/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(114,184,137,0.08),transparent_30%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* CTA section */}
        <div className="relative -top-1 pt-12 sm:pt-16">
          <div className="relative overflow-hidden rounded-2xl section-brand-forest px-6 py-10 sm:px-10 lg:px-14 lg:py-12">
            <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
            <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#72B889]/10 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5">
                  <Sprout size={14} className="text-white" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    Better Agriculture. Better Future.
                  </span>
                </div>

                <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-[42px]">
                  Good food starts
                  <br className="hidden sm:block" /> with better farming.
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-white sm:text-base">
                  Discover our farm products and connect with us for quality,
                  reliable agricultural solutions.
                </p>
              </div>

              <Link
                href="/products"
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#F8F8EF] px-7 py-4 text-sm font-bold text-[#174B32] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
              >
                Explore Our Products
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#174B32] text-white transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main footer */}
        <div className="grid grid-cols-1 gap-12 pb-14 pt-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-14">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F2E8] text-[#174B32]">
                <Sprout size={27} strokeWidth={1.8} />
              </div>

              <div>
                <span className="block text-xl font-extrabold tracking-tight text-white">
                  {siteConfig.name || "Better Future Farm"}
                </span>
                <span className="mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.24em] text-white">
                  Growing a better tomorrow
                </span>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white">
              {siteConfig.description ||
                "Committed to responsible farming, quality agricultural products, and building a better future through sustainable agriculture."}
            </p>

            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#0B2D20]"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <FooterHeading>Explore</FooterHeading>
            <div className="flex flex-col gap-4">
              {exploreLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </div>
          </div>

          {/* Farming */}
          <div className="lg:col-span-2">
            <FooterHeading>Our Farming</FooterHeading>
            <div className="flex flex-col gap-4">
              {farmingLinks.map((link) => (
                <FooterLink key={link.href} href={link.href}>
                  {link.label}
                </FooterLink>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <FooterHeading>Get In Touch</FooterHeading>

            <p className="mb-6 max-w-sm text-sm leading-6 text-white">
              Have a question, want to place an order, or explore a partnership?
              We would love to hear from you.
            </p>

            <div className="space-y-5">
              {siteConfig.address && (
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-white">
                    <MapPin size={17} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Our Location
                    </p>
                    <p className="mt-1 text-sm leading-6 text-white">
                      {siteConfig.address}
                    </p>
                  </div>
                </div>
              )}

              {siteConfig.phone && (
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="group flex items-center gap-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-white transition-colors group-hover:bg-white group-hover:text-[#0B2D20]">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Call Us
                    </p>
                    <p className="mt-1 text-sm text-white transition-colors group-hover:text-white">
                      {siteConfig.phone}
                    </p>
                  </div>
                </a>
              )}

              {siteConfig.email && (
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-center gap-3"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-white transition-colors group-hover:bg-white group-hover:text-[#0B2D20]">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Email Us
                    </p>
                    <p className="mt-1 break-all text-sm text-white transition-colors group-hover:text-white">
                      {siteConfig.email}
                    </p>
                  </div>
                </a>
              )}

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-white">
                  <Clock3 size={16} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                    Working Hours
                  </p>
                  <p className="mt-1 text-sm text-white">
                    Monday – Saturday, 8:00 AM – 5:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Brand statement */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 sm:flex-row">
          <div className="flex items-center gap-2 text-sm text-white">
            <Leaf size={15} className="text-white" />
            <span>Growing responsibly. Feeding communities.</span>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#B9D9B9]"
          >
            Let's work together
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {currentYear} {siteConfig.name || "Better Future Farm"}. All
            rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-white"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
