export function Press() {
  return (
    <section className="bg-white dark:bg-black py-12 border-b border-gray-200 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-8">
          As Featured In
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 sm:gap-x-16 lg:gap-x-24 opacity-60 grayscale dark:invert">
          {/* Placeholder for press logos - using text as placeholder, but you would replace these with actual SVG logos */}
          <div className="text-2xl font-serif font-bold text-gray-900">VOGUE</div>
          <div className="text-2xl font-sans font-black tracking-tighter text-gray-900">GQ</div>
          <div className="text-2xl font-serif italic text-gray-900">The New York Times</div>
          <div className="text-2xl font-sans font-bold text-gray-900">WIRED</div>
          <div className="text-2xl font-serif font-medium tracking-widest text-gray-900">MONOCLE</div>
        </div>
      </div>
    </section>
  );
}