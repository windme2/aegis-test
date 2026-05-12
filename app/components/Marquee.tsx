export function Marquee() {
  const words = [
    "LIFETIME WARRANTY",
    "•",
    "FREE WORLDWIDE SHIPPING",
    "•",
    "SUSTAINABLY MADE",
    "•",
    "PREMIUM MATERIALS",
    "•",
    "30-DAY RETURNS",
    "•",
  ];

  return (
    <div className="overflow-hidden bg-gray-900 py-4 dark:bg-white text-white dark:text-gray-900 border-y border-gray-800 dark:border-gray-200">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Duplicate the array twice to ensure smooth infinite scrolling */}
        {[...words, ...words, ...words, ...words].map((word, idx) => (
          <span
            key={idx}
            className={`mx-4 text-xs font-bold tracking-widest ${
              word === "•" ? "opacity-50" : ""
            }`}
          >
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}