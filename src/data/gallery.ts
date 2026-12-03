
import type { GalleryImage } from "@/types";

const image = (filename: string) =>
  `/images/gallery/${filename}`;

export const galleryImages: GalleryImage[] = [
  // =========================
  // POULTRY FARMING
  // =========================
  {
    id: "gallery-1",
    title: "Layer Hens",
    category: "Poultry",
    image: image("layer-hens.webp"),
    alt: "Healthy layer hens inside a poultry house",
    description: "Healthy layer hens raised for fresh egg production.",
  },
  {
    id: "gallery-2",
    title: "Broiler Chickens",
    category: "Poultry",
    image: image("broiler-chickens.webp"),
    alt: "Broiler chickens raised on the farm",
    description: "Quality broiler chickens raised for meat production.",
  },
  {
    id: "gallery-3",
    title: "Fresh Farm Eggs",
    category: "Poultry",
    image: image("fresh-eggs.webp"),
    alt: "Fresh eggs collected from layer hens",
    description: "Fresh eggs carefully collected and prepared for customers.",
  },
  {
    id: "gallery-4",
    title: "Young Chicks",
    category: "Poultry",
    image: image("young-chicks.webp"),
    alt: "Young chicks in a clean brooding area",
    description: "Young chicks receiving proper care and attention.",
  },
  {
    id: "gallery-5",
    title: "Free-Range Chickens",
    category: "Poultry",
    image: image("free-range-chickens.webp"),
    alt: "Healthy free-range chickens",
    description: "Farm-raised chickens in a suitable outdoor environment.",
  },
  {
    id: "gallery-6",
    title: "Poultry Management",
    category: "Poultry",
    image: image("poultry-management.webp"),
    alt: "Poultry farm management and daily care",
    description: "Daily poultry care, feeding and flock management.",
  },

  // =========================
  // PIG FARMING
  // =========================
  {
    id: "gallery-7",
    title: "Healthy Piglets",
    category: "Pig Farming",
    image: image("piglets.webp"),
    alt: "Healthy young piglets on the farm",
    description: "Young piglets raised under proper farm management.",
  },
  {
    id: "gallery-8",
    title: "Mature Pigs",
    category: "Pig Farming",
    image: image("mature-pigs.webp"),
    alt: "Mature pigs raised on the farm",
    description: "Healthy pigs raised for commercial production.",
  },
  {
    id: "gallery-9",
    title: "Breeding Sows",
    category: "Pig Farming",
    image: image("breeding-sows.webp"),
    alt: "Female breeding pigs on the farm",
    description: "Breeding sows supporting sustainable pig production.",
  },
  {
    id: "gallery-10",
    title: "Breeding Boars",
    category: "Pig Farming",
    image: image("breeding-boars.webp"),
    alt: "Male breeding pigs",
    description: "Quality breeding stock for pig farming.",
  },
  {
    id: "gallery-11",
    title: "Pig Housing",
    category: "Pig Farming",
    image: image("pig-housing.webp"),
    alt: "Clean and well-maintained pig housing",
    description: "Pig housing designed to support animal welfare.",
  },
  {
    id: "gallery-12",
    title: "Pig Feeding",
    category: "Pig Farming",
    image: image("pig-feeding.webp"),
    alt: "Pigs receiving their daily feed",
    description: "Proper feeding and nutrition for healthy pig growth.",
  },

  // =========================
  // CROP FARMING
  // =========================
  {
    id: "gallery-13",
    title: "Maize Production",
    category: "Crop Farming",
    image: image("maize-field.webp"),
    alt: "Green maize growing in an agricultural field",
    description: "Maize cultivation and crop production.",
  },
  {
    id: "gallery-14",
    title: "Vegetable Farming",
    category: "Crop Farming",
    image: image("vegetable-farming.webp"),
    alt: "Healthy vegetables growing on a farm",
    description: "Fresh vegetable production for local markets.",
  },
  {
    id: "gallery-15",
    title: "Farm Harvest",
    category: "Crop Farming",
    image: image("crop-harvest.webp"),
    alt: "Harvested agricultural produce",
    description: "Harvesting quality agricultural produce.",
  },

  // =========================
  // FARM FACILITIES
  // =========================
  {
    id: "gallery-16",
    title: "Farm Facilities",
    category: "Farm Facilities",
    image: image("farm-facilities.webp"),
    alt: "Agricultural farm buildings and facilities",
    description: "Farm infrastructure supporting daily operations.",
  },
  {
    id: "gallery-17",
    title: "Animal Housing",
    category: "Farm Facilities",
    image: image("animal-housing.webp"),
    alt: "Farm animal housing facilities",
    description: "Proper housing facilities for livestock.",
  },

  // =========================
  // GENERAL FARM ACTIVITIES
  // =========================
  {
    id: "gallery-18",
    title: "Farm Team at Work",
    category: "General Activities",
    image: image("farm-team.webp"),
    alt: "Farm workers carrying out daily agricultural activities",
    description: "Our team working together to maintain farm operations.",
  },
];

export const galleryCategories = [
  "All",
  ...Array.from(new Set(galleryImages.map((g) => g.category))),
];
