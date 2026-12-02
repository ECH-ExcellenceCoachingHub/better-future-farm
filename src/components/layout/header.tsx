
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";

import {
  Menu,
  Phone,
  Mail,
  MapPin,
  ChevronDown,
  ShoppingCart,
  ArrowRight,
  Leaf,
  Sprout,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { cartItemCount } from "@/lib/cart";

// ==========================================
// NAVIGATION CONFIGURATION
// ==========================================

type NavItem = {
  name: string;
  href: string;
  items?: { name: string; href: string }[];
};

const mainNav: NavItem[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  {
    name: "Our Farming",
    href: "/farming",
    items: [
      { name: "Poultry Farming", href: "/farming/poultry" },
      { name: "Pig Farming", href: "/farming/pig-farming" },
      { name: "Crop Farming", href: "/farming/crop-farming" },
      { name: "Other Activities", href: "/farming/other-activities" },
    ],
  },
  { name: "Our Products", href: "/products" },
  { name: "Sustainability", href: "/sustainability" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact Us", href: "/contact" },
];

// ==========================================
// HEADER
// ==========================================

export function Header() {
  const pathname = usePathname();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  // Update shopping cart count
  useEffect(() => {
    const updateCart = () => setCartCount(cartItemCount());

    updateCart();

    window.addEventListener("storage", updateCart);
    window.addEventListener("focus", updateCart);
    window.addEventListener("cart:change", updateCart);

    return () => {
      window.removeEventListener("storage", updateCart);
      window.removeEventListener("focus", updateCart);
      window.removeEventListener("cart:change", updateCart);
    };
  }, []);

  // Detect page scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus after navigation
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">

      {/* =====================================
          MAIN NAVIGATION
      ====================================== */}

      <div
        className={cn(
          "bg-white/95 backdrop-blur-xl transition-all duration-300",
          scrolled
            ? "shadow-md border-b border-brand-sage/70"
            : "border-b border-border"
        )}
      >
        <div className="container">
          <div className="flex h-[76px] lg:h-[86px] items-center justify-between gap-4">

            {/* BRAND LOGO */}

            <Link
              href="/"
              aria-label="Better Future Farm homepage"
              className="group flex items-center gap-3 shrink-0"
            >
              <div className="relative flex size-11 lg:size-12 items-center justify-center rounded-2xl bg-brand-forest shadow-md shadow-brand-forest/15 transition-transform duration-300 group-hover:scale-105">
                <Sprout className="size-6 text-white" />

                <span className="absolute -bottom-1 -right-1 size-3 rounded-full bg-brand-gold border-2 border-white" />
              </div>

              <div className="leading-tight">
                <span className="block text-[17px] lg:text-[19px] font-extrabold tracking-tight text-brand-charcoal">
                  Better Future
                </span>
                <span className="block text-[11px] lg:text-xs font-bold tracking-[0.19em] uppercase text-brand-green">
                  Farm
                </span>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}

            <nav
              className="hidden xl:flex items-center gap-6 2xl:gap-8"
              aria-label="Main navigation"
            >
              {mainNav.map((item) => {
                const active = isActive(item.href);

                if (item.items) {
                  const dropdownOpen = openDropdown === item.name;

                  return (
                    <div
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(item.name)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown((current) =>
                            current === item.name ? null : item.name
                          )
                        }
                        aria-expanded={dropdownOpen}
                        aria-haspopup="true"
                        className={cn(
                          "relative flex items-center gap-1.5 py-3 text-[13px] font-semibold transition-colors",
                          active || dropdownOpen
                            ? "text-brand-forest"
                            : "text-brand-charcoal/75 hover:text-brand-forest"
                        )}
                      >
                        {item.name}

                        <ChevronDown
                          className={cn(
                            "size-3.5 transition-transform duration-200",
                            dropdownOpen && "rotate-180"
                          )}
                        />

                        <span
                          className={cn(
                            "absolute -bottom-1 left-0 h-0.5 rounded-full bg-brand-gold transition-all duration-300",
                            active || dropdownOpen ? "w-full" : "w-0"
                          )}
                        />
                      </button>

                      <AnimatePresence>
                        {dropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 top-full z-50 mt-2 w-64 overflow-hidden rounded-2xl border border-brand-sage/70 bg-white p-2 shadow-2xl shadow-brand-forest/10"
                          >
                            <div className="px-3 py-3 border-b border-border mb-1">
                              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-green">
                                Explore our operations
                              </p>
                              <p className="text-sm font-bold text-brand-charcoal mt-1">
                                Our Farming
                              </p>
                            </div>

                            {item.items.map((sub) => (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className={cn(
                                  "flex items-center justify-between rounded-xl px-3 py-3 text-sm transition-colors group",
                                  isActive(sub.href)
                                    ? "bg-brand-sage/40 text-brand-forest font-semibold"
                                    : "text-brand-charcoal/80 hover:bg-brand-warm hover:text-brand-forest"
                                )}
                              >
                                <span className="flex items-center gap-3">
                                  <span className="size-1.5 rounded-full bg-brand-gold" />
                                  {sub.name}
                                </span>

                                <ArrowRight className="size-3.5 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "relative py-3 text-[13px] font-semibold transition-colors",
                      active
                        ? "text-brand-forest"
                        : "text-brand-charcoal/75 hover:text-brand-forest"
                    )}
                  >
                    {item.name}

                    <span
                      className={cn(
                        "absolute -bottom-1 left-0 h-0.5 rounded-full bg-brand-gold transition-all duration-300",
                        active ? "w-full" : "w-0"
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* DESKTOP ACTIONS */}

            <div className="hidden xl:flex items-center gap-3 shrink-0">

              {/* Cart */}
              <Link
                href="/cart"
                aria-label={`Shopping cart with ${cartCount} items`}
                className="relative flex size-11 items-center justify-center rounded-full border border-border text-brand-forest transition-all hover:bg-brand-sage/40 hover:border-brand-green"
              >
                <ShoppingCart className="size-[18px]" />

                <span className="absolute -right-1 -top-1 flex size-[19px] items-center justify-center rounded-full bg-brand-gold text-[10px] font-extrabold text-white ring-2 ring-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              </Link>

              {/* Order CTA */}
              <Button
                asChild
                className="h-11 rounded-full px-5 bg-brand-forest text-white hover:bg-brand-forest-dark shadow-md shadow-brand-forest/10 transition-all hover:-translate-y-0.5"
              >
                <Link href="/products">
                  Order Products
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>

            {/* MOBILE AND TABLET ACTIONS */}

            <div className="flex xl:hidden items-center gap-2">

              <Link
                href="/cart"
                aria-label={`Shopping cart with ${cartCount} items`}
                className="relative flex size-10 items-center justify-center rounded-full border border-border text-brand-forest"
              >
                <ShoppingCart className="size-[18px]" />

                {cartCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex size-[18px] items-center justify-center rounded-full bg-brand-gold text-[10px] font-bold text-white">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>

              <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open navigation menu"
                    className="flex size-10 items-center justify-center rounded-full bg-brand-forest text-white shadow-md transition-transform hover:scale-105 active:scale-95"
                  >
                    <Menu className="size-5" />
                  </button>
                </SheetTrigger>

                <SheetContent
                  side="right"
                  className="w-[88vw] max-w-[390px] border-l border-brand-sage/60 bg-white p-0 flex flex-col"
                >
                  {/* MOBILE HEADER */}

                  <SheetHeader className="border-b border-border bg-brand-forest-deep p-6 text-left">
                    <SheetTitle className="text-white">
                      <div className="flex items-center gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-white/10">
                          <Sprout className="size-6 text-brand-gold-light" />
                        </div>

                        <div>
                          <span className="block text-lg font-extrabold">
                            Better Future Farm
                          </span>
                          <span className="block text-[10px] font-medium tracking-[0.18em] uppercase text-white/60">
                            Growing a better future
                          </span>
                        </div>
                      </div>
                    </SheetTitle>
                  </SheetHeader>

                  {/* MOBILE NAVIGATION */}

                  <div className="flex-1 overflow-y-auto p-5">
                    <p className="mb-3 px-3 text-[10px] font-extrabold tracking-[0.2em] uppercase text-brand-green">
                      Main Navigation
                    </p>

                    <nav className="space-y-1" aria-label="Mobile navigation">
                      {mainNav.map((item) => {
                        if (item.items) {
                          return (
                            <MobileDropdown
                              key={item.name}
                              item={item}
                              pathname={pathname}
                              onClose={() => setMobileOpen(false)}
                            />
                          );
                        }

                        const active = isActive(item.href);

                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all",
                              active
                                ? "bg-brand-sage/50 text-brand-forest"
                                : "text-brand-charcoal hover:bg-brand-warm hover:text-brand-forest"
                            )}
                          >
                            {item.name}

                            {active && (
                              <span className="size-2 rounded-full bg-brand-gold" />
                            )}
                          </Link>
                        );
                      })}
                    </nav>

                    {/* MOBILE CONTACT DETAILS */}

                    <div className="mt-8 rounded-2xl bg-brand-warm p-5">
                      <div className="flex items-center gap-2 mb-4">
                        <Leaf className="size-4 text-brand-green" />
                        <h3 className="text-sm font-bold text-brand-charcoal">
                          Get in Touch
                        </h3>
                      </div>

                      {siteConfig.phone && (
                        <a
                          href={`tel:${siteConfig.phone}`}
                          className="flex items-center gap-3 py-2 text-sm text-brand-charcoal/75"
                        >
                          <Phone className="size-4 text-brand-green" />
                          {siteConfig.phone}
                        </a>
                      )}

                      {siteConfig.email && (
                        <a
                          href={`mailto:${siteConfig.email}`}
                          className="flex items-center gap-3 py-2 text-sm text-brand-charcoal/75 break-all"
                        >
                          <Mail className="size-4 text-brand-green shrink-0" />
                          {siteConfig.email}
                        </a>
                      )}
                    </div>
                  </div>

                  {/* MOBILE BOTTOM ACTIONS */}

                  <div className="border-t border-border bg-white p-5 space-y-3">
                    <Button
                      asChild
                      className="w-full h-12 rounded-full bg-brand-forest text-white hover:bg-brand-forest-dark"
                    >
                      <Link
                        href="/products"
                        onClick={() => setMobileOpen(false)}
                      >
                        Explore Our Products
                        <ArrowRight className="ml-2 size-4" />
                      </Link>
                    </Button>

                    <p className="text-center text-[11px] text-muted-foreground">
                      Quality agriculture. A better future.
                    </p>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

          </div>
        </div>
      </div>
    </header>
  );
}

// ==========================================
// MOBILE DROPDOWN
// ==========================================

function MobileDropdown({
  item,
  pathname,
  onClose,
}: {
  item: NavItem;
  pathname: string;
  onClose: () => void;
}) {
  const [expanded, setExpanded] = useState(
    pathname.startsWith(item.href)
  );

  const active = pathname.startsWith(item.href);

  return (
    <div>
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        className={cn(
          "flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition-all",
          active
            ? "bg-brand-sage/50 text-brand-forest"
            : "text-brand-charcoal hover:bg-brand-warm"
        )}
      >
        {item.name}

        <ChevronDown
          className={cn(
            "size-4 transition-transform duration-300",
            expanded && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="ml-5 mt-1 mb-2 border-l-2 border-brand-sage pl-3 space-y-1">
              {item.items?.map((sub) => {
                const subActive =
                  pathname === sub.href ||
                  pathname.startsWith(`${sub.href}/`);

                return (
                  <Link
                    key={sub.name}
                    href={sub.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-between rounded-lg px-3 py-3 text-[13px] transition-colors",
                      subActive
                        ? "bg-brand-sage/40 font-bold text-brand-forest"
                        : "text-brand-charcoal/70 hover:bg-brand-warm hover:text-brand-forest"
                    )}
                  >
                    {sub.name}
                    <ArrowRight className="size-3.5" />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
