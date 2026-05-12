export function VideoShowcase() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full overflow-hidden bg-gray-900">
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute h-full w-full object-cover opacity-60 mix-blend-luminosity"
          poster="https://images.unsplash.com/photo-1490204780554-b4a1b0213197?w=1600&h=900&fit=crop"
        >
          {/* Placeholder for an actual video file (e.g. mp4, webm) */}
          <source src="https://player.vimeo.com/external/494254256.sd.mp4?s=d04e7ac46bba00b4af54bb97e510eedab3ca79dc&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white lg:px-8">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-gray-300">
          The Commuter Series
        </p>
        <h2 className="text-4xl font-bold tracking-tight sm:text-6xl max-w-3xl">
          Move freely through the urban jungle.
        </h2>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <a
            href="#"
            className="group flex items-center gap-x-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-gray-900 transition hover:bg-gray-200"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
            </svg>
            Watch the Film
          </a>
        </div>
      </div>
    </section>
  );
}