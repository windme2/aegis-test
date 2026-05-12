import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <div className="relative bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-6xl mb-6">
            Carry your world.
          </h1>
          <p className="text-lg leading-8 text-gray-600 dark:text-gray-400 mb-8 max-w-xl mx-auto md:mx-0">
            Discover our premium selection of bags. Whether you are looking for a minimal tote, a sturdy backpack, or an elegant crossbody, we have the perfect companion for your everyday journeys.
          </p>
          <div className="flex items-center justify-center md:justify-start gap-x-6">
            <a
              href="#products"
              className="rounded-md bg-gray-900 dark:bg-white px-6 py-3 text-lg font-semibold text-white dark:text-gray-900 shadow-sm hover:bg-gray-800 dark:hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors"
            >
              Shop Bags
            </a>
            <a href="#" className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-50">
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="flex-1 relative w-full aspect-square max-w-md md:max-w-none">
          <Image
            src="https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=800&h=800&fit=crop"
            alt="Premium bags collection hero image"
            fill
            className="object-cover rounded-2xl shadow-xl"
            priority
          />
        </div>
      </div>
    </div>
  );
}