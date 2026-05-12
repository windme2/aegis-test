import Image from "next/image";

export function Collections() {
  const collections = [
    {
      name: "The Travel Collection",
      description: "Built for the long haul.",
      image: "https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800&h=1000&fit=crop",
      href: "#",
    },
    {
      name: "Everyday Carry",
      description: "Essentials for the daily commute.",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&h=1000&fit=crop",
      href: "#",
    },
    {
      name: "Apparel",
      description: "Minimalist wardrobe staples.",
      image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=1000&fit=crop",
      href: "#",
    },
  ];

  return (
    <section className="bg-white dark:bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Shop by Collection</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Curated assortments for every aspect of your life.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((collection) => (
            <a key={collection.name} href={collection.href} className="group relative block w-full overflow-hidden rounded-2xl aspect-[4/5]">
              <Image
                src={collection.image}
                alt={collection.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8">
                <h3 className="text-2xl font-bold text-white mb-2">{collection.name}</h3>
                <p className="text-gray-200">{collection.description}</p>
                <div className="mt-4 inline-flex items-center text-sm font-semibold text-white">
                  Explore <span className="ml-2 group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}