"use client";

import { useState } from "react";
import { products, type Product } from "@/app/data/products";
import { ProductCard } from "./ProductCard";

type Category = "all" | "bags" | "cloth" | "tshirt";

export function ProductGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("bags");

  const filtered =
    selectedCategory === "all"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="w-full">
      <div className="flex gap-3 mb-12 justify-center sm:justify-start">
        {["all", "bags", "cloth", "tshirt"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat as Category)}
            className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
              selectedCategory === cat
                ? "bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900"
                : "bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-800"
            }`}
          >
            {cat === "all" ? "All" : cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
