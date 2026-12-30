"use client";

import React, { useMemo, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS, CATEGORIES, type ProductCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc";

function ShopCatalog() {
  const searchParams = useSearchParams();
  const initialCategoryParam = searchParams.get("category");

  const validInitialCategory = CATEGORIES.includes(
    initialCategoryParam as ProductCategory
  )
    ? (initialCategoryParam as ProductCategory)
    : "All";

  const [selectedCategory, setSelectedCategory] = useState<
    ProductCategory | "All"
  >(validInitialCategory);
  const [prevParam, setPrevParam] = useState(initialCategoryParam);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  if (initialCategoryParam !== prevParam) {
    setPrevParam(initialCategoryParam);
    setSelectedCategory(validInitialCategory);
  }

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.shortTagline.toLowerCase().includes(query) ||
        product.keyIngredients.some((ing) =>
          ing.name.toLowerCase().includes(query)
        )
      );
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="bg-cream min-h-screen py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b border-black/10 pb-8 mb-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-maroon font-medium mb-2">
            The Apothecary
          </p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-obsidian">
              All Formulations
            </h1>
            <p className="text-xs text-obsidian/60">
              Showing {filteredProducts.length} of {PRODUCTS.length} clinical products
            </p>
          </div>
        </div>

        {/* Controls: Search, Category Pills, Sort */}
        <div className="space-y-5 mb-10">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            {/* Instant Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-obsidian/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product, concern, or ingredient..."
                className="w-full pl-10 pr-9 py-3 text-sm bg-white border border-black/15 focus:outline-none focus:border-maroon text-obsidian placeholder:text-obsidian/45"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-obsidian/45 hover:text-maroon"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Price Sorting */}
            <div className="flex items-center gap-2.5">
              <SlidersHorizontal className="w-4 h-4 text-obsidian/60" />
              <label
                htmlFor="sort-select"
                className="text-xs uppercase tracking-[0.14em] text-obsidian/60"
              >
                Sort:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-white border border-black/15 px-3.5 py-2.5 text-xs text-obsidian focus:outline-none focus:border-maroon"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Pill Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors ${
                selectedCategory === "All"
                  ? "bg-maroon text-cream border-maroon"
                  : "bg-white text-obsidian border-black/10 hover:border-maroon"
              }`}
            >
              All
            </button>
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors ${
                  selectedCategory === category
                    ? "bg-maroon text-cream border-maroon"
                    : "bg-white text-obsidian border-black/10 hover:border-maroon"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-black/10 p-12 text-center space-y-4">
            <p className="font-serif text-xl text-obsidian">
              No formulations match your search
            </p>
            <p className="text-xs text-obsidian/60">
              Try clearing your search term or selecting another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="inline-block bg-maroon text-cream text-xs uppercase tracking-[0.15em] px-6 py-3 hover:bg-maroon-dark transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-cream min-h-screen py-16 text-center text-xs uppercase tracking-[0.18em] text-obsidian/60">
          Loading Formulations...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
