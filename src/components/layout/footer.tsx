
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

// Custom SVG icons — no external icon package required
function Icon({
  name,
  size = 20,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "sprout":
      return (
        <svg {...common}>
          <path d="M12 22v-9" />
          <path d="M12 13C12 6 5 5 3 5c0 7 3 10 9 10" />
          <path d="M12 10c0-5 4-7 9-7 0 6-3 9-9 9" />
        </svg>
      );

    case "facebook":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z" />
        </svg>
      );

    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
        </svg>
      );

    case "twitter":
      return (
        <svg {...common} fill="currentColor" stroke="none">
          <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.7l7.3-8.4L2.3 2h6.5l4.5 6.7L18.9 2zm-1.1 18h1.7L7.8 3.9H6z" />
        </svg>
      );

    case "whatsapp":
      return (
        <svg {...common}>
          <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
          <path d="M9 8.5c.3-.5.6-.5.9-.5l.7 1.7-.7.9c.7 1.4 1.6 2.3 3 3l.9-.8 1.7.8c.1.3 0 .7-.3 1-.5.5-1.2.7-2 .5-2.4-.6-5.1-3.3-5.7-5.7-.2-.4.2-.9.5-.9Z" />
        </svg>
      );

    case "location":
      return (
        <svg {...common}>
          <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
          <circle cx="12" cy="10" r="2.5" />
        </svg>
      );

    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
        </svg>
      );

    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );

    default:
      return null;
  }
}

// Website navigation
const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact", href: "/contact" },
];

const farmingLinks = [
  { label: "Poultry Farming", href: "/farming/poultry" },
  { label: "Pig Farming", href: "/farming/pig-farming" },
  { label: "Crop Farming", href: "/farming/crop-farming" },
  { label: "Other Activities", href: "/farming/other-activities" },
];

// Social media links
const socialLinks = [
  { href: siteConfig.social?.facebook, icon: "facebook", label: "Facebook" },
  { href: siteConfig.social?.instagram, icon: "instagram", label: "Instagram" },
  { href: siteConfig.social?.twitter, icon: "twitter", label: "X / Twitter" },
  { href: siteConfig.social?.whatsapp, icon: "whatsapp", label: "WhatsApp" },
].filter((item) => item.href);

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-brand-forest-deep text-white">

      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr] lg:gap-12">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">

              <div className="relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-forest">
                <Icon name="sprout" size={27} className="text-white" />

                <span className="absolute -bottom-1 -right-1 size-3 rounded-full border-2 border-brand-forest-deep bg-brand-gold" />
              </div>

              <div className="leading-tight">
                <span className="block text-lg font-bold tracking-tight text-white">
                  Better Future
                </span>

                <span className="mt-0.5 block text-[11px] font-bold uppercase tracking-[0.2em] text-brand-gold">
                  Farm
                </span>
              </div>

            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
              {siteConfig.description ||
                "Better Future Farm is a Rwandan agricultural enterprise specializing in poultry and pig farming, alongside crop production. We are committed to quality, innovation and sustainable agriculture."}
            </p>

            {socialLinks.length > 0 && (
              <div className="mt-6 flex items-center gap-3">
                {socialLinks.map(({ href, icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full border border-white/15 text-white/80 transition-all duration-200 hover:border-brand-gold hover:bg-brand-gold hover:text-brand-forest-deep"
                  >
                    <Icon name={icon} size={18} />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Explore */}
          <div>
            <h3 className="!text-white mb-6 text-sm font-bold uppercase tracking-wider">
              Explore
              <span className="mt-3 block h-0.5 w-8 rounded-full bg-brand-gold" />
            </h3>

            <ul className="space-y-4">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors duration-200 hover:text-brand-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Farming */}
          <div>
            <h3 className="!text-white mb-6 text-sm font-bold uppercase tracking-wider">
              Our Farming
              <span className="mt-3 block h-0.5 w-8 rounded-full bg-brand-gold" />
            </h3>

            <ul className="space-y-4">
              {farmingLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/80 transition-colors duration-200 hover:text-brand-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="!text-white mb-6 text-sm font-bold uppercase tracking-wider">
              Contact Us
              <span className="mt-3 block h-0.5 w-8 rounded-full bg-brand-gold" />
            </h3>

            <div className="space-y-5 text-sm text-white/80">

              {siteConfig.address && (
                <div className="flex items-start gap-3">
                  <Icon
                    name="location"
                    size={18}
                    className="mt-0.5 shrink-0 text-brand-gold"
                  />
                  <span className="leading-6">{siteConfig.address}</span>
                </div>
              )}

              <a
                href={`tel:${siteConfig.phone || "07886111084"}`}
                className="flex items-center gap-3 transition-colors hover:text-brand-gold"
              >
                <Icon name="phone" size={18} className="shrink-0 text-brand-gold" />
                <span>{siteConfig.phone || "07886111084"}</span>
              </a>

              <a
                href={`mailto:${siteConfig.email || "bemelyse@gmail.com"}`}
                className="flex items-start gap-3 transition-colors hover:text-brand-gold"
              >
                <Icon
                  name="mail"
                  size={18}
                  className="mt-0.5 shrink-0 text-brand-gold"
                />
                <span className="break-all">
                  {siteConfig.email || "bemelyse@gmail.com"}
                </span>
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col gap-5 border-t border-white/15 pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-xs leading-6 text-white/60">
            © {year}{" "}
            {siteConfig.name || "Better Future Farm"}. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/70">
            <Link
              href="/privacy"
              className="transition-colors hover:text-brand-gold"
            >
              Privacy Policy
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-brand-gold"
            >
              Terms & Conditions
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
}
