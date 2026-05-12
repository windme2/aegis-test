import Image from "next/image";

export function Story() {
  return (
    <section className="bg-white dark:bg-black py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-16 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center">
          <div className="lg:pr-8 lg:pt-4">
            <div className="lg:max-w-lg">
              <h2 className="text-base font-semibold leading-7 text-gray-500 dark:text-gray-400 uppercase tracking-wide">Our Story</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">The Art of Craftsmanship</p>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
                It started with a simple idea: a bag shouldn&apos;t just carry your belongings; it should carry your story. Every stitch, every cut of full-grain leather, and every piece of heavy-duty canvas is meticulously chosen to withstand the test of time.
              </p>
              <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
                We design for the modern traveler, the daily commuter, and everyone in between. Our products age beautifully with you, adopting a unique patina that reflects your everyday journeys.
              </p>
              <div className="mt-8">
                <a
                  href="#"
                  className="inline-flex items-center gap-x-2 text-base font-semibold leading-6 text-gray-900 dark:text-gray-50 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                >
                  Read our full manifesto <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </div>
          <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[600px] overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&h=900&fit=crop"
              alt="Person carrying a stylish canvas bag in an urban setup"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}