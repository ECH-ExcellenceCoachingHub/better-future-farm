import type { FarmingActivity, FarmingItem } from "@/types";

function img(id: number, w = 1200, h = 800) {
  return `https://picsum.photos/id/${id}/${w}/${h}`;
}

export const farmingActivities: FarmingActivity[] = [
  {
    id: "poultry",
    title: "Poultry Farming",
    slug: "poultry",
    description:
      "We specialize in broiler and layer production, supplying fresh eggs and live chickens to customers across Rwanda.",
    image: img(100),
    linkText: "Explore Poultry",
    linkHref: "/farming/poultry",
    items: [
      {
        id: "broilers",
        title: "Broiler Production",
        description: "Fast-growing chickens raised for meat production under humane conditions.",
      },
      {
        id: "layers",
        title: "Layer Production",
        description: "Productive laying hens supplying fresh eggs to the market.",
      },
      {
        id: "eggs",
        title: "Eggs",
        description: "Fresh farm eggs available in trays for households and businesses.",
      },
      {
        id: "live-chickens",
        title: "Live Chickens",
        description: "Healthy live chickens for meat production and restocking.",
      },
    ],
  },
  {
    id: "pig",
    title: "Pig Farming",
    slug: "pig-farming",
    description:
      "Responsible pig farming producing live pigs, piglets and quality breeding stock for Rwandan farmers.",
    image: img(110),
    linkText: "Explore Pigs",
    linkHref: "/farming/pig-farming",
    items: [
      {
        id: "live-pigs",
        title: "Live Pigs",
        description: "Healthy live pigs raised for meat production.",
      },
      {
        id: "piglets",
        title: "Piglets",
        description: "Young piglets from our breeding programme for new and expanding piggeries.",
      },
      {
        id: "breeding-pigs",
        title: "Breeding Pigs",
        description: "Quality breeding stock selected for health and productivity.",
      },
    ],
  },
  {
    id: "crop",
    title: "Crop Farming",
    slug: "crop-farming",
    description:
      "Sustainable crop production supporting our farming operations and the local agricultural economy.",
    image: img(120),
    linkText: "Explore Crops",
    linkHref: "/farming/crop-farming",
    items: [
      {
        id: "crop-production",
        title: "Crop Production",
        description: "Seasonal crop production using responsible agricultural practices.",
      },
    ],
  },
  {
    id: "other",
    title: "Other Activities",
    slug: "other-activities",
    description:
      "Additional agricultural activities are introduced as they are confirmed and documented.",
    image: img(130),
    linkText: "Learn More",
    linkHref: "/farming/other-activities",
    items: [],
  },
];

export function getActivityBySlug(slug: string): FarmingActivity | undefined {
  return farmingActivities.find((a) => a.slug === slug);
}
