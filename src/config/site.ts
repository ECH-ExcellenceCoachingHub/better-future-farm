export const siteConfig = {
  name: "Better Future Farm",
  slogan: "Growing Agriculture. Raising a Better Future.",
  description:
    "Better Future Farm is a Rwandan agricultural enterprise specializing in poultry and pig farming, alongside crop production. We are committed to quality, innovation and sustainable agriculture.",
  location: "Rwanda",
  phone: "07886111084",
  whatsapp: "07886111084",
  email: "",
  address: "",
  logo: "/logo/logo.svg",
  logoAlt: "Better Future Farm logo",
  social: {
    facebook: "",
    instagram: "",
    twitter: "",
    whatsapp: "07886111084",
  },
  navigation: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Our Farming", href: "/farming" },
    { name: "Our Products", href: "/products" },
    { name: "Sustainability", href: "/sustainability" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact Us", href: "/contact" },
  ],
} as const;

export const NAVIGATION = siteConfig.navigation;

export type NavItem = (typeof siteConfig.navigation)[number];
