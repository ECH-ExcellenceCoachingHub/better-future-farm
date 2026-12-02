import { siteConfig } from "@/config/site";

export function buildSEO({
  title,
  description,
  path = "/",
  image = "/images/og-default.jpg",
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}) {
  const url = `https://betterfuturefarm.rw${path}`;
  return {
    title: `${title} | ${siteConfig.name}`,
    description,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      images: [{ url: image }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [image],
    },
    alternates: {
      canonical: url,
    },
  };
}

export function jsonLdOrganization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: "https://betterfuturefarm.rw",
    logo: siteConfig.logo,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressCountry: "RW",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone,
        contactType: "customer service",
        availableLanguage: ["en", "rw", "fr"],
      },
    ],
  };
}

export function jsonLdBreadcrumb(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `https://betterfuturefarm.rw${item.href}`,
    })),
  };
}
