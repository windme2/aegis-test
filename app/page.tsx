import { AnnouncementBar } from "@/app/components/AnnouncementBar";
import { Navbar } from "@/app/components/Navbar";
import { Hero } from "@/app/components/Hero";
import { Press } from "@/app/components/Press";
import { VideoShowcase } from "@/app/components/VideoShowcase";
import { Marquee } from "@/app/components/Marquee";
import { Materials } from "@/app/components/Materials";
import { Collections } from "@/app/components/Collections";
import { Features } from "@/app/components/Features";
import { Story } from "@/app/components/Story";
import { ProductGrid } from "@/app/components/ProductGrid";
import { Journal } from "@/app/components/Journal";
import { Testimonials } from "@/app/components/Testimonials";
import { Gallery } from "@/app/components/Gallery";
import { Faq } from "@/app/components/Faq";
import { Newsletter } from "@/app/components/Newsletter";
import { Footer } from "@/app/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black font-[family-name:var(--font-geist-sans)]">
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <Press />
      <Marquee />
      <VideoShowcase />
      <Materials />
      <Collections />
      <Features />
      <Story />
      <main id="products" className="mx-auto max-w-7xl px-6 py-20 sm:px-8 sm:py-24 border-t border-gray-200 dark:border-gray-800">
        <div className="mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-50 mb-4">
            Curated Collection
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
            Discover our minimal and modern selection, specializing in premium bags and apparel built for the modern journey.
          </p>
        </div>
        <ProductGrid />
      </main>
      <Journal />
      <Testimonials />
      <Gallery />
      <Faq />
      <Newsletter />
      <Footer />
    </div>
  );
}
