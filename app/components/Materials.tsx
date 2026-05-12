import Image from "next/image";

export function Materials() {
  return (
    <section className="bg-gray-900 text-white py-24 sm:py-32 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none">
        <Image 
          src="https://images.unsplash.com/photo-1558509893-683a30704d98?w=1200&h=800&fit=crop"
          alt="Leather texture texture background"
          fill
          className="object-cover"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6">
              Unyielding Materials. <br className="hidden sm:block" />
              Uncompromising Quality.
            </h2>
            <p className="text-lg leading-8 text-gray-300 mb-8">
              We sourced the globe for the most resilient components. Our signature 24oz waxed canvas repels water, while our full-grain vegetable-tanned leather develops a rich patina that tells the story of your travels.
            </p>
            
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Weatherproof Canvas</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">Woven tight and treated to ensure your contents remain perfectly dry, no matter the elements.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-2.25-1.313M21 7.5v2.25m0-2.25l-2.25 1.313M3 7.5l2.25-1.313M3 7.5l2.25 1.313M3 7.5v2.25m9 3l2.25-1.313M12 12.75l-2.25-1.313M12 12.75V15m0 6.75l2.25-1.313M12 21.75V19.5m0 2.25l-2.25-1.313m0-16.875L12 2.25l2.25 1.313M21 14.25v2.25l-2.25 1.313m-13.5 0L3 16.5v-2.25" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">YKK® Aquaguard Zippers</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">The industry standard in waterproof closures. Smooth, reliable, and completely sealed.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="relative aspect-square rounded-2xl overflow-hidden mt-12">
              <Image 
                src="https://images.unsplash.com/photo-1628151527453-2775aeda89af?w=500&h=500&fit=crop"
                alt="Close up of leather stitching"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=500&h=500&fit=crop"
                alt="Close up of canvas material"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}