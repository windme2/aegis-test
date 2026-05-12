export function Newsletter() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl mb-4">
            Join the Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            Subscribe to our newsletter for exclusive offers, early access to new collections, and inspiring stories.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Enter your email"
              className="min-w-0 flex-auto rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-black px-4 py-3 text-base text-gray-900 dark:text-white placeholder-gray-400 focus:border-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900 dark:focus:border-white dark:focus:ring-white"
            />
            <button
              type="submit"
              className="flex-none rounded-md bg-gray-900 dark:bg-white px-8 py-3 text-base font-semibold text-white dark:text-gray-900 shadow-sm hover:bg-gray-800 dark:hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}