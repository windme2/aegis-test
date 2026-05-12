import { testimonials } from "@/app/data/siteData";

export function Testimonials() {
  return (
    <section className="bg-gray-50 dark:bg-gray-900 py-24 sm:py-32 border-t border-b border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-lg font-semibold leading-8 tracking-tight text-gray-600 dark:text-gray-400 uppercase">Testimonials</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Trusted by everyday travelers
          </p>
        </div>
        <div className="mx-auto mt-16 flow-root max-w-2xl sm:mt-20 lg:mx-0 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((review, idx) => (
              <div key={idx} className="flex flex-col justify-between bg-white dark:bg-black p-8 shadow-sm ring-1 ring-gray-900/5 dark:ring-white/10 rounded-2xl">
                <blockquote className="text-gray-700 dark:text-gray-300 leading-relaxed text-base">
                  &ldquo;{review.body}&rdquo;
                </blockquote>
                <div className="mt-6 flex items-center gap-x-4">
                  <div className="h-10 w-10 flex-none rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-500 dark:text-gray-400 font-bold">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">{review.author}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{review.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}