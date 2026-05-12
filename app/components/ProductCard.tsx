import Image from "next/image";
import { Product } from "@/app/data/products";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden bg-gray-100 dark:bg-gray-900 aspect-square mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <h3 className="text-lg font-medium text-gray-900 dark:text-gray-50 mb-1">
        {product.name}
      </h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
        {product.description}
      </p>
      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold text-gray-900 dark:text-gray-50">
          ${product.price}
        </span>
        <span className="text-xs px-2 py-1 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded">
          {product.category}
        </span>
      </div>
    </div>
  );
}
