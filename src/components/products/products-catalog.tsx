
"use client";

import { useMemo, useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";

const categories = [
  { key: "all", label: "All Products" },
  { key: "poultry", label: "Poultry" },
  { key: "pig", label: "Pig Farming" },
  { key: "crop", label: "Crops" },
  { key: "other", label: "Other Products" },
];

export function ProductsCatalog() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" ||
        product.category === activeCategory;

      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        (product.shortDescription ?? "").toLowerCase().includes(query) ||
        (product.tags ?? []).some((tag) =>
          tag.toLowerCase().includes(query)
        );

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <div className="mt-12">

      {/* FILTER AND SEARCH */}
      <div className="flex flex-col gap-6 mb-10">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

          {/* CATEGORY FILTERS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => {
              const isActive = activeCategory === category.key;

              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setActiveCategory(category.key)}
                  aria-pressed={isActive}
                  className={`
                    whitespace-nowrap px-5 py-2.5 rounded-full
                    text-sm font-semibold border transition-all duration-200
                    ${
                      isActive
                        ? "bg-brand-forest text-warm-white border-brand-forest shadow-sm"
                        : "bg-white text-muted-foreground border-border hover:border-brand-forest hover:text-brand-forest"
                    }
                  `}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* SEARCH */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
            />

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search farm products..."
              aria-label="Search farm products"
              className="
                w-full pl-11 pr-11 py-3 rounded-xl
                border border-border bg-white
                text-charcoal text-sm
                placeholder:text-muted-foreground
                focus:outline-none focus:ring-2
                focus:ring-brand-forest/20
                focus:border-brand-forest
                transition-all
              "
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-brand-forest"
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>

        {/* RESULTS SUMMARY */}
        <div className="flex items-center justify-between border-b border-border pb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <SlidersHorizontal size={16} />
            <span>
              Showing{" "}
              <strong className="text-charcoal">
                {filteredProducts.length}
              </strong>{" "}
              of {products.length} products
            </span>
          </div>

          {(search || activeCategory !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("all");
              }}
              className="text-sm font-semibold text-brand-forest hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* PRODUCT GRID */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      ) : (
        /* EMPTY STATE */
        <div className="py-20 text-center border border-dashed border-border rounded-2xl bg-white/50">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-brand-forest/10 flex items-center justify-center">
            <Search size={27} className="text-brand-forest" />
          </div>

          <h3 className="text-xl font-semibold text-charcoal mb-2">
            No products found
          </h3>

          <p className="text-muted-foreground text-sm max-w-md mx-auto mb-6">
            We couldn't find any products matching your search.
            Try another product name or explore a different category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setActiveCategory("all");
            }}
            className="px-6 py-3 rounded-full bg-brand-forest text-white text-sm font-semibold hover:bg-brand-forest/90 transition-colors"
          >
            View All Products
          </button>
        </div>
      )}
    </div>
  );
}
