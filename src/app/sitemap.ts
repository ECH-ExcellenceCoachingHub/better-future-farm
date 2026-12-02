import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://betterfuturefarm.rw";

  const routes = [
    "",
    "/about",
    "/farming",
    "/farming/poultry",
    "/farming/pig-farming",
    "/farming/crop-farming",
    "/farming/other-activities",
    "/products",
    "/products/fresh-eggs",
    "/products/live-chickens",
    "/products/live-pigs",
    "/products/piglets",
    "/products/breeding-pigs",
    "/products/layer-hens",
    "/products/broiler-chickens",
    "/products/poultry-feed",
    "/cart",
    "/checkout",
    "/sustainability",
    "/gallery",
    "/contact",
    "/privacy",
    "/terms",
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  return routes as MetadataRoute.Sitemap;
}
