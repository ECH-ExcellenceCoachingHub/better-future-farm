import type { GalleryImage } from "@/types";

function unsplash(id: string, w = 1000, h = 750) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "gallery-1",
    title: "Layer Hens",
    category: "Poultry",
    image: unsplash("1603498484791-5b5e9b4e8b9a"),
    alt: "Layer hens in a poultry house at Better Future Farm, Rwanda",
    description: "Healthy layer hens producing fresh eggs.",
  },
  {
    id: "gallery-2",
    title: "Broiler Chickens",
    category: "Poultry",
    image: unsplash("1616335264103-7c3b8b7b4b5b"),
    alt: "Broiler chickens at Better Future Farm",
    description: "Fast-growing broiler chickens for meat production.",
  },
  {
    id: "gallery-3",
    title: "Fresh Eggs",
    category: "Poultry",
    image: unsplash("1585238342111-9e3a1e8b1d8c"),
    alt: "Fresh farm eggs from Better Future Farm",
    description: "Fresh eggs collected from our layer houses.",
  },
  {
    id: "gallery-4",
    title: "Live Pigs",
    category: "Pig Farming",
    image: unsplash("1546106705-b84c814cffde"),
    alt: "Live pigs at Better Future Farm",
    description: "Healthy live pigs raised responsibly.",
  },
  {
    id: "gallery-5",
    title: "Piglets",
    category: "Pig Farming",
    image: unsplash("1516467508483-a7212febe31a"),
    alt: "Piglets at Better Future Farm",
    description: "Young piglets from our breeding programme.",
  },
  {
    id: "gallery-6",
    title: "Breeding Stock",
    category: "Pig Farming",
    image: unsplash("1558449709-e11389d0a7c1"),
    alt: "Breeding pigs at Better Future Farm",
    description: "Quality breeding pigs for Rwandan farmers.",
  },
  {
    id: "gallery-7",
    title: "Crop Fields",
    category: "Crop Farming",
    image: unsplash("1500937386664-56d1dfef3854"),
    alt: "Crop fields at Better Future Farm",
    description: "Sustainable crop production on our farm.",
  },
  {
    id: "gallery-8",
    title: "Farm Facilities",
    category: "Farm Facilities",
    image: unsplash("1523050854058-8df90110c9f1"),
    alt: "Farm facilities at Better Future Farm",
    description: "Modern farm facilities supporting our operations.",
  },
  {
    id: "gallery-9",
    title: "Farm Activities",
    category: "General Activities",
    image: unsplash("1500530855697-b586d89ba3ee"),
    alt: "Farm team at work at Better Future Farm",
    description: "Our team working across the farm.",
  },
];

export const galleryCategories = [
  "All",
  ...Array.from(new Set(galleryImages.map((g) => g.category))),
];
