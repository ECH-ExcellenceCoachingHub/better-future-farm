export type ProductCategory = "poultry" | "pig" | "crop" | "other";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  description: string;
  shortDescription?: string;
  image: string;
  gallery?: string[];
  unit?: string;
  price?: number;
  availability?: "in_stock" | "limited" | "out_of_stock" | "on_request";
  featured?: boolean;
  whatsappMessage?: string;
  tags?: string[];
}

export interface FarmingActivity {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  linkText?: string;
  linkHref?: string;
  items?: FarmingItem[];
}

export interface FarmingItem {
  id: string;
  title: string;
  description: string;
  image?: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  description?: string;
}

export interface SiteContact {
  label: string;
  value: string;
  href?: string;
  icon?: string;
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}
