
import type { Product } from "@/types";

/**
 * Store real product photographs in:
 * public/images/products/
 *
 * Use WebP or optimized JPEG images.
 */
const image = (filename: string, w = 800, h = 800) =>
  `/images/products/${filename}`;

export const products: Product[] = [
  // =========================
  // POULTRY PRODUCTS
  // =========================
  {
    id: "fresh-eggs",
    name: "Fresh Farm Eggs",
    slug: "fresh-eggs",
    category: "poultry",
    description:
      "Fresh, nutritious eggs collected from our healthy layer hens. Carefully handled and packed for households, hotels and retailers.",
    shortDescription: "Fresh farm eggs, carefully collected and packed.",
    image: image("fresh-eggs.webp"),
    gallery: [
      image("fresh-eggs.webp", 1200, 900),
      image("eggs-in-trays.webp", 1200, 900),
      image("brown-eggs.webp", 1200, 900),
    ],
    unit: "tray",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["eggs", "poultry", "fresh", "breakfast"],
  },
  {
    id: "broiler-chickens",
    name: "Broiler Chickens",
    slug: "broiler-chickens",
    category: "poultry",
    description:
      "Healthy, well-fed broiler chickens raised for quality meat production. Available in different growth stages.",
    shortDescription: "Quality broiler chickens for meat production.",
    image: image("broiler-chickens.webp"),
    gallery: [
      image("broiler-chickens.webp"),
      image("broiler-chicken-flock.webp"),
    ],
    unit: "bird",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["broilers", "chicken", "meat", "poultry"],
  },
  {
    id: "layer-hens",
    name: "Layer Hens",
    slug: "layer-hens",
    category: "poultry",
    description:
      "Productive layer hens suitable for commercial and small-scale egg production.",
    shortDescription: "Productive hens for egg farming.",
    image: image("layer-hens.webp"),
    gallery: [image("layer-hens.webp"), image("laying-hens-farm.webp")],
    unit: "bird",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["layers", "hens", "eggs", "poultry"],
  },
  {
    id: "day-old-chicks",
    name: "Day-Old Chicks",
    slug: "day-old-chicks",
    category: "poultry",
    description:
      "Young chicks for farmers starting or expanding poultry production. Contact us for breed and availability information.",
    shortDescription: "Healthy chicks for starting poultry farming.",
    image: image("day-old-chicks.webp"),
    gallery: [image("day-old-chicks.webp"), image("young-chicks.webp")],
    unit: "chick",
    price: undefined,
    availability: "on_request",
    featured: false,
    tags: ["chicks", "poultry", "breeding"],
  },
  {
    id: "live-chickens",
    name: "Free-Range Chickens",
    slug: "live-chickens",
    category: "poultry",
    description:
      "Healthy farm-raised chickens suitable for households, restaurants and poultry farmers.",
    shortDescription: "Healthy live chickens raised on our farm.",
    image: image("free-range-chickens.webp"),
    gallery: [
      image("free-range-chickens.webp"),
      image("chickens-farm.webp"),
    ],
    unit: "bird",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["chickens", "free-range", "poultry"],
  },
  {
    id: "cockerels",
    name: "Young Cockerels",
    slug: "young-cockerels",
    category: "poultry",
    description:
      "Healthy young male chickens suitable for poultry breeding and meat production.",
    shortDescription: "Young healthy male chickens.",
    image: image("cockerels.webp"),
    gallery: [image("cockerels.webp")],
    unit: "bird",
    price: undefined,
    availability: "on_request",
    featured: false,
    tags: ["cockerels", "chickens", "poultry"],
  },
  {
    id: "poultry-feed",
    name: "Poultry Feed",
    slug: "poultry-feed",
    category: "poultry",
    description:
      "Balanced poultry feed formulated to support healthy growth, egg production and good flock performance.",
    shortDescription: "Nutritious feed for layers and broilers.",
    image: image("poultry-feed.webp"),
    gallery: [image("poultry-feed.webp"), image("chicken-feed-bags.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["feed", "poultry", "nutrition"],
  },
  {
    id: "poultry-manure",
    name: "Poultry Manure",
    slug: "poultry-manure",
    category: "poultry",
    description:
      "Organic poultry manure that can be used as a soil conditioner and source of nutrients for crop production.",
    shortDescription: "Organic manure for crop farming.",
    image: image("poultry-manure.webp"),
    gallery: [image("poultry-manure.webp")],
    unit: "bag",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["manure", "organic", "fertilizer"],
  },

  // =========================
  // PIG FARMING PRODUCTS
  // =========================
  {
    id: "piglets",
    name: "Healthy Piglets",
    slug: "piglets",
    category: "pig",
    description:
      "Healthy young piglets from our breeding programme, suitable for farmers establishing or expanding pig farming operations.",
    shortDescription: "Healthy piglets for your pig farm.",
    image: image("piglets.webp"),
    gallery: [image("piglets.webp"), image("young-piglets.webp")],
    unit: "piglet",
    price: undefined,
    availability: "limited",
    featured: true,
    tags: ["piglets", "pigs", "breeding", "livestock"],
  },
  {
    id: "live-pigs",
    name: "Mature Pigs",
    slug: "live-pigs",
    category: "pig",
    description:
      "Healthy mature pigs raised with responsible farming practices. Available in different sizes.",
    shortDescription: "Farm-raised pigs available in different sizes.",
    image: image("mature-pigs.webp"),
    gallery: [image("mature-pigs.webp"), image("pigs-farm.webp")],
    unit: "pig",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["pigs", "livestock", "meat"],
  },
  {
    id: "breeding-sows",
    name: "Breeding Sows",
    slug: "breeding-sows",
    category: "pig",
    description:
      "Selected female breeding pigs suitable for farmers interested in establishing or improving their pig breeding operations.",
    shortDescription: "Female breeding pigs for pig farming.",
    image: image("breeding-sows.webp"),
    gallery: [image("breeding-sows.webp")],
    unit: "pig",
    price: undefined,
    availability: "on_request",
    featured: true,
    tags: ["sows", "breeding", "pigs"],
  },
  {
    id: "breeding-boars",
    name: "Breeding Boars",
    slug: "breeding-boars",
    category: "pig",
    description:
      "Healthy male breeding pigs selected for breeding programmes and herd improvement.",
    shortDescription: "Male breeding stock for pig farmers.",
    image: image("breeding-boars.webp"),
    gallery: [image("breeding-boars.webp")],
    unit: "pig",
    price: undefined,
    availability: "on_request",
    featured: false,
    tags: ["boars", "breeding", "pigs"],
  },
  {
    id: "pig-feed",
    name: "Pig Feed",
    slug: "pig-feed",
    category: "pig",
    description:
      "Nutritious feed for different pig growth stages, supporting healthy development and productivity.",
    shortDescription: "Quality feed for healthy pig growth.",
    image: image("pig-feed.webp"),
    gallery: [image("pig-feed.webp"), image("pig-feed-bags.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["pig-feed", "nutrition", "pigs"],
  },
  {
    id: "pig-manure",
    name: "Organic Pig Manure",
    slug: "pig-manure",
    category: "pig",
    description:
      "Organic pig manure for agricultural soil improvement and crop production.",
    shortDescription: "Organic manure for productive farmland.",
    image: image("pig-manure.webp"),
    gallery: [image("pig-manure.webp")],
    unit: "bag",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["manure", "organic", "fertilizer"],
  },

  // =========================
  // CROP PRODUCTS
  // =========================
  {
    id: "maize",
    name: "Fresh Maize",
    slug: "maize",
    category: "crop",
    description:
      "Quality farm-grown maize available for household consumption, traders and food processing businesses.",
    shortDescription: "Quality maize harvested from our farm.",
    image: image("maize.webp"),
    gallery: [image("maize.webp"), image("maize-harvest.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["maize", "corn", "cereals"],
  },
  {
    id: "dry-maize",
    name: "Dry Maize Grain",
    slug: "dry-maize",
    category: "crop",
    description:
      "Properly dried maize grain suitable for storage, milling and animal feed preparation.",
    shortDescription: "Dry maize grain for storage and milling.",
    image: image("dry-maize.webp"),
    gallery: [image("dry-maize.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["maize", "grain", "cereals"],
  },
  {
    id: "beans",
    name: "Fresh Beans",
    slug: "beans",
    category: "crop",
    description:
      "Farm-grown beans suitable for household consumption, restaurants and wholesale buyers.",
    shortDescription: "Quality beans from our farm.",
    image: image("beans.webp"),
    gallery: [image("beans.webp"), image("dry-beans.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["beans", "legumes", "food"],
  },
  {
    id: "irish-potatoes",
    name: "Irish Potatoes",
    slug: "irish-potatoes",
    category: "crop",
    description:
      "Freshly harvested Irish potatoes for households, restaurants and food distributors.",
    shortDescription: "Fresh farm-harvested potatoes.",
    image: image("irish-potatoes.webp"),
    gallery: [image("irish-potatoes.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["potatoes", "vegetables", "food"],
  },
  {
    id: "sweet-potatoes",
    name: "Sweet Potatoes",
    slug: "sweet-potatoes",
    category: "crop",
    description:
      "Fresh sweet potatoes harvested for household consumption and commercial distribution.",
    shortDescription: "Fresh nutritious sweet potatoes.",
    image: image("sweet-potatoes.webp"),
    gallery: [image("sweet-potatoes.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["sweet-potatoes", "roots", "food"],
  },
  {
    id: "tomatoes",
    name: "Fresh Tomatoes",
    slug: "tomatoes",
    category: "crop",
    description:
      "Fresh farm-grown tomatoes for households, restaurants, hotels and food retailers.",
    shortDescription: "Fresh tomatoes for everyday cooking.",
    image: image("tomatoes.webp"),
    gallery: [image("tomatoes.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: true,
    tags: ["tomatoes", "vegetables", "fresh"],
  },
  {
    id: "onions",
    name: "Fresh Onions",
    slug: "onions",
    category: "crop",
    description:
      "Quality onions suitable for home kitchens, restaurants and wholesale supply.",
    shortDescription: "Fresh onions from our farm.",
    image: image("onions.webp"),
    gallery: [image("onions.webp")],
    unit: "kg",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["onions", "vegetables", "food"],
  },
  {
    id: "cabbage",
    name: "Fresh Cabbages",
    slug: "cabbage",
    category: "crop",
    description:
      "Fresh green cabbages harvested for households, restaurants and vegetable retailers.",
    shortDescription: "Fresh green cabbages.",
    image: image("cabbage.webp"),
    gallery: [image("cabbage.webp")],
    unit: "piece",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["cabbage", "vegetables", "fresh"],
  },
  {
    id: "avocados",
    name: "Fresh Avocados",
    slug: "avocados",
    category: "crop",
    description:
      "Fresh avocados for households, retailers and food businesses.",
    shortDescription: "Fresh farm-grown avocados.",
    image: image("avocados.webp"),
    gallery: [image("avocados.webp")],
    unit: "piece",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["avocados", "fruits", "fresh"],
  },

  // =========================
  // OTHER FARM PRODUCTS
  // =========================
  {
    id: "organic-compost",
    name: "Organic Compost",
    slug: "organic-compost",
    category: "other",
    description:
      "Organic compost for improving soil structure and supporting healthy crop production.",
    shortDescription: "Natural compost for healthier soil.",
    image: image("organic-compost.webp"),
    gallery: [image("organic-compost.webp")],
    unit: "bag",
    price: undefined,
    availability: "in_stock",
    featured: false,
    tags: ["compost", "organic", "soil"],
  },
  {
    id: "vegetable-seeds",
    name: "Vegetable Seeds",
    slug: "vegetable-seeds",
    category: "other",
    description:
      "Selected vegetable seeds for farmers and home gardeners. Contact us for available varieties.",
    shortDescription: "Seeds for your vegetable garden.",
    image: image("vegetable-seeds.webp"),
    gallery: [image("vegetable-seeds.webp")],
    unit: "pack",
    price: undefined,
    availability: "on_request",
    featured: false,
    tags: ["seeds", "vegetables", "farming"],
  },
];

export const productsByCategory: Record<Product["category"], Product[]> = {
  poultry: products.filter((p) => p.category === "poultry"),
  pig: products.filter((p) => p.category === "pig"),
  crop: products.filter((p) => p.category === "crop"),
  other: products.filter((p) => p.category === "other"),
};

export const featuredProducts = products.filter((p) => p.featured);

export function getProductBySlug(
  slug: string,
): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/**
 * Returns products from the same category first,
 * then products with matching tags.
 */
export function getRelatedProducts(
  product: Product,
  limit = 4,
): Product[] {
  return products
    .filter((p) => p.id !== product.id)
    .map((p) => {
      const sharedTags =
        p.tags?.filter((tag) => product.tags?.includes(tag) ?? false).length ?? 0;

      const sameCategory = p.category === product.category;

      return {
        product: p,
        score: (sameCategory ? 10 : 0) + sharedTags,
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.product);
}
