import type { Product } from "@/types";

function unsplash(id: string, w = 800, h = 600) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;
}

export const products: Product[] = [
  {
    id: "fresh-eggs",
    name: "Fresh Eggs",
    slug: "fresh-eggs",
    category: "poultry",
    description:
      "Fresh, high-quality eggs from our layer hens. Produced under humane conditions on our farm in Rwanda.",
    shortDescription: "Fresh farm eggs from our layer hens.",
    image: unsplash("1585238342111-9e3a1e8b1d8c", 800, 800),
    gallery: [unsplash("1585238342111-9e3a1e8b1d8c", 1200, 900), unsplash("1559181568-33e99001c7c4", 1200, 900)],
    unit: "tray",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["eggs", "poultry", "breakfast"],
  },
  {
    id: "live-chickens",
    name: "Live Chickens",
    slug: "live-chickens",
    category: "poultry",
    description:
      "Healthy live chickens raised on our farm. Suitable for meat production and smallholder restocking.",
    shortDescription: "Healthy live chickens for meat production.",
    image: unsplash("1616335264103-7c3b8b7b4b5b", 800, 800),
    gallery: [unsplash("1616335264103-7c3b8b7b4b5b", 1200, 900), unsplash("1558449709-e11389d0a7c1", 1200, 900)],
    unit: "bird",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["chickens", "poultry", "livestock"],
  },
  {
    id: "live-pigs",
    name: "Live Pigs",
    slug: "live-pigs",
    category: "pig",
    description:
      "Healthy live pigs raised with responsible farming practices. Available in various sizes.",
    shortDescription: "Healthy live pigs for meat production.",
    image: unsplash("1546106705-b84c814cffde", 800, 800),
    gallery: [unsplash("1546106705-b84c814cffde", 1200, 900), unsplash("1558449709-e11389d0a7c1", 1200, 900)],
    unit: "pig",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["pigs", "pork", "livestock"],
  },
  {
    id: "piglets",
    name: "Piglets",
    slug: "piglets",
    category: "pig",
    description:
      "Young piglets from our breeding programme. Ideal for farmers starting or expanding a piggery.",
    shortDescription: "Young piglets from our breeding programme.",
    image: unsplash("1516467508483-a7212febe31a", 800, 800),
    gallery: [unsplash("1516467508483-a7212febe31a", 1200, 900), unsplash("1546106705-b84c814cffde", 1200, 900)],
    unit: "piglet",
    price: undefined,
    availability: "limited",
    featured: true,
    tags: ["piglets", "breeding", "pigs"],
  },
  {
    id: "breeding-pigs",
    name: "Breeding Pigs",
    slug: "breeding-pigs",
    category: "pig",
    description:
      "Quality breeding stock selected for health and productivity. Supports sustainable pig farming in Rwanda.",
    shortDescription: "Quality breeding stock for pig farming.",
    image: unsplash("1558449709-e11389d0a7c1", 800, 800),
    gallery: [unsplash("1558449709-e11389d0a7c1", 1200, 900), unsplash("1546106705-b84c814cffde", 1200, 900)],
    unit: "pig",
    price: undefined,
    availability: "on_request",
    featured: true,
    tags: ["breeding", "pigs", "livestock"],
  },
  {
    id: "layer-hens",
    name: "Layer Hens",
    slug: "layer-hens",
    category: "poultry",
    description:
      "Productive layer hens for egg production. Vaccinated and ready for laying.",
    shortDescription: "Productive layer hens for egg production.",
    image: unsplash("1603498484791-5b5e9b4e8b9a", 800, 800),
    gallery: [unsplash("1603498484791-5b5e9b4e8b9a", 1200, 900), unsplash("1585238342111-9e3a1e8b1d8c", 1200, 900)],
    unit: "bird",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["hens", "layers", "eggs"],
  },
  {
    id: "broiler-chickens",
    name: "Broiler Chickens",
    slug: "broiler-chickens",
    category: "poultry",
    description:
      "Fast-growing broiler chickens for meat production. Raised with quality feed and care.",
    shortDescription: "Fast-growing broiler chickens for meat.",
    image: unsplash("1616335264103-7c3b8b7b4b5b", 800, 800),
    gallery: [unsplash("1616335264103-7c3b8b7b4b5b", 1200, 900), unsplash("1558449709-e11389d0a7c1", 1200, 900)],
    unit: "bird",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["broilers", "meat", "poultry"],
  },
  {
    id: "poultry-feed",
    name: "Poultry Feed",
    slug: "poultry-feed",
    category: "poultry",
    description:
      "Nutritionally balanced feed for layers and broilers. Supports healthy growth and egg production.",
    shortDescription: "Nutritionally balanced poultry feed.",
    image: unsplash("1583337198-8599c53a75b2", 800, 800),
    gallery: [unsplash("1583337198-8599c53a75b2", 1200, 900)],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["feed", "poultry", "nutrition"],
  },
];

export const productsByCategory: Record<Product["category"], Product[]> = {
  poultry: products.filter((p) => p.category === "poultry"),
  pig: products.filter((p) => p.category === "pig"),
  crop: products.filter((p) => p.category === "crop"),
  other: products.filter((p) => p.category === "other"),
};

export const featuredProducts = products.filter((p) => p.featured);

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(
  product: Product,
  limit = 3,
): Product[] {
  return products
    .filter(
      (p) => p.id !== product.id && p.category === product.category,
    )
    .slice(0, limit);
}
