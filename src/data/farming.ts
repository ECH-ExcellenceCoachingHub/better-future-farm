
import type { FarmingActivity, FarmingItem } from "@/types";

const productImage = (filename: string) =>
  `/images/products/${filename}`;

export const farmingActivities: FarmingActivity[] = [
  // ==========================================
  // POULTRY FARMING
  // ==========================================
  {
    id: "poultry",
    title: "Poultry Farming",
    slug: "poultry",
    description:
      "We specialize in broiler and layer production, supplying quality live chickens, fresh eggs and poultry products to households, businesses and farmers across Rwanda.",
    image: productImage("broiler-chickens.webp"),
    linkText: "Explore Poultry",
    linkHref: "/farming/poultry",
    items: [
      {
        id: "broilers",
        title: "Broiler Production",
        description:
          "Raising healthy, fast-growing broiler chickens for quality meat production.",
      },
      {
        id: "layers",
        title: "Layer Production",
        description:
          "Rearing productive laying hens for consistent fresh egg production.",
      },
      {
        id: "eggs",
        title: "Fresh Egg Production",
        description:
          "Collecting, sorting and supplying fresh farm eggs to households and businesses.",
      },
      {
        id: "live-chickens",
        title: "Live Chicken Supply",
        description:
          "Supplying healthy live chickens for meat production and poultry restocking.",
      },
      {
        id: "chick-rearing",
        title: "Chick Rearing",
        description:
          "Brooding and caring for young chicks to support healthy development and survival.",
      },
      {
        id: "poultry-feeding",
        title: "Poultry Nutrition",
        description:
          "Providing balanced feeding programmes for healthy growth and productive laying hens.",
      },
      {
        id: "poultry-management",
        title: "Poultry Health Management",
        description:
          "Maintaining proper hygiene, vaccination programmes and flock management practices.",
      },
      {
        id: "poultry-manure",
        title: "Poultry Manure Production",
        description:
          "Collecting and managing poultry manure for agricultural soil improvement.",
      },
    ],
  },

  // ==========================================
  // PIG FARMING
  // ==========================================
  {
    id: "pig",
    title: "Pig Farming",
    slug: "pig-farming",
    description:
      "We focus on responsible pig production, breeding and rearing, supplying healthy piglets, mature pigs and quality breeding stock to farmers.",
    image: productImage("mature-pigs.webp"),
    linkText: "Explore Pig Farming",
    linkHref: "/farming/pig-farming",
    items: [
      {
        id: "live-pigs",
        title: "Live Pig Production",
        description:
          "Raising healthy pigs for commercial meat production and livestock supply.",
      },
      {
        id: "piglets",
        title: "Piglet Production",
        description:
          "Breeding and raising young piglets for farmers starting or expanding their piggeries.",
      },
      {
        id: "breeding-pigs",
        title: "Pig Breeding",
        description:
          "Maintaining quality breeding stock to support sustainable pig production.",
      },
      {
        id: "breeding-sows",
        title: "Sow Management",
        description:
          "Managing breeding females and supporting healthy reproduction and piglet development.",
      },
      {
        id: "boar-management",
        title: "Boar Management",
        description:
          "Selecting and managing male breeding pigs for herd improvement.",
      },
      {
        id: "pig-feeding",
        title: "Pig Nutrition",
        description:
          "Providing appropriate feeding programmes for piglets, growers and mature pigs.",
      },
      {
        id: "pig-housing",
        title: "Pig Housing",
        description:
          "Maintaining suitable housing, hygiene and living conditions for healthy livestock.",
      },
      {
        id: "pig-manure",
        title: "Organic Pig Manure",
        description:
          "Collecting and managing pig manure for use in sustainable agricultural production.",
      },
    ],
  },

  // ==========================================
  // CROP FARMING
  // ==========================================
  {
    id: "crop",
    title: "Crop Farming",
    slug: "crop-farming",
    description:
      "We engage in crop production focused on quality agricultural produce, responsible land management and contributing to Rwanda's food supply.",
    image: productImage("maize.webp"),
    linkText: "Explore Crop Farming",
    linkHref: "/farming/crop-farming",
    items: [
      {
        id: "maize-production",
        title: "Maize Production",
        description:
          "Growing and harvesting maize for food consumption, storage and agricultural markets.",
      },
      {
        id: "bean-production",
        title: "Bean Production",
        description:
          "Cultivating quality beans for household consumption and commercial distribution.",
      },
      {
        id: "potato-production",
        title: "Irish Potato Production",
        description:
          "Growing Irish potatoes for households, restaurants and agricultural markets.",
      },
      {
        id: "sweet-potato-production",
        title: "Sweet Potato Production",
        description:
          "Cultivating nutritious sweet potatoes for local consumption and distribution.",
      },
      {
        id: "vegetable-production",
        title: "Vegetable Production",
        description:
          "Growing fresh vegetables including tomatoes, onions and cabbages.",
      },
      {
        id: "fruit-production",
        title: "Fruit Production",
        description:
          "Cultivating fruit crops such as avocados for households and local markets.",
      },
      {
        id: "crop-harvesting",
        title: "Harvesting and Post-Harvest Handling",
        description:
          "Harvesting, sorting and handling agricultural produce to maintain quality.",
      },
      {
        id: "soil-management",
        title: "Soil Management",
        description:
          "Improving soil productivity through appropriate organic matter and responsible farming practices.",
      },
    ],
  },

  // ==========================================
  // OTHER FARMING ACTIVITIES
  // ==========================================
  {
    id: "other",
    title: "Other Farm Activities",
    slug: "other-activities",
    description:
      "We support agricultural productivity through complementary farming activities, organic inputs and responsible farm resource management.",
    image: productImage("organic-compost.webp"),
    linkText: "Explore Other Activities",
    linkHref: "/farming/other-activities",
    items: [
      {
        id: "organic-fertilizer",
        title: "Organic Fertilizer Production",
        description:
          "Managing organic farm waste and manure to produce useful agricultural soil inputs.",
      },
      {
        id: "compost-production",
        title: "Compost Production",
        description:
          "Turning suitable organic materials into compost for improving soil health.",
      },
      {
        id: "animal-feed",
        title: "Animal Feed Management",
        description:
          "Managing animal feed resources to support livestock nutrition and farm productivity.",
      },
      {
        id: "farm-waste",
        title: "Farm Waste Management",
        description:
          "Promoting responsible handling and reuse of agricultural waste.",
      },
      {
        id: "farm-management",
        title: "Integrated Farm Management",
        description:
          "Coordinating livestock, crop production and farm resources for sustainable operations.",
      },
    ],
  },
];

export function getActivityBySlug(
  slug: string,
): FarmingActivity | undefined {
  return farmingActivities.find((activity) => activity.slug === slug);
}

export function getFarmingActivityItems(
  activity: FarmingActivity,
): FarmingItem[] {
  return activity.items ?? [];
}

export const farmingActivityCategories = farmingActivities.map(
  ({ id, title, slug, image }) => ({
    id,
    title,
    slug,
    image,
  }),
);
