import Image from "next/image";

export function Journal() {
  const posts = [
    {
      title: "Packing for a Weekend Getaway",
      excerpt: "How to fit everything you need into our Classic Duffle without compromising on style or wrinkling your favorite clothes.",
      image: "https://images.unsplash.com/photo-1506544777-64cfbea1d4f6?w=600&h=400&fit=crop",
      date: "Sep 24, 2026",
      readTime: "5 min read",
      category: "Guides"
    },
    {
      title: "The Art of Vegetable Tanning",
      excerpt: "Behind the scenes of our Italian tannery partners and why we choose environmentally conscious methods over harsh chemicals.",
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&h=400&fit=crop",
      date: "Aug 12, 2026",
      readTime: "8 min read",
      category: "Craftsmanship"
    }
  ];

  return (
    <section className="bg-gray-50 py-24 dark:bg-gray-900/50 sm:py-32 border-t border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Field Journal</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Stories, guides, and insights from the Aegis community.
          </p>
        </div>
        
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
          {posts.map((post) => (
            <article key={post.title} className="flex flex-col items-start justify-between group">
              <div className="relative w-full aspect-[16/9] sm:aspect-[2/1] lg:aspect-[3/2] overflow-hidden rounded-2xl bg-gray-100">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="max-w-xl mt-8">
                <div className="flex items-center gap-x-4 text-xs mb-4">
                  <span className="text-gray-500 dark:text-gray-400">{post.date}</span>
                  <span className="relative z-10 rounded-full bg-gray-100 dark:bg-gray-800 px-3 py-1.5 font-medium text-gray-600 dark:text-gray-300">
                    {post.category}
                  </span>
                  <span className="text-gray-500 dark:text-gray-400">{post.readTime}</span>
                </div>
                <div className="group relative">
                  <h3 className="text-xl font-bold leading-6 text-gray-900 dark:text-white group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors">
                    <a href="#">
                      <span className="absolute inset-0" />
                      {post.title}
                    </a>
                  </h3>
                  <p className="mt-4 line-clamp-3 text-sm leading-6 text-gray-600 dark:text-gray-400">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 flex items-center font-bold text-sm text-gray-900 dark:text-white">
                  Read article <span className="ml-2">&rarr;</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href="#" className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-50 hover:underline underline-offset-4">
            View all articles
          </a>
        </div>
      </div>
    </section>
  );
}