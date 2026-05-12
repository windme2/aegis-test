import Link from "next/link";
import { navigation } from "@/app/data/siteData";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-black/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold tracking-widest text-gray-900 dark:text-white hover:opacity-80 transition-opacity">
          AEGIS
        </Link>
        <nav className="hidden md:flex gap-8">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href} className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors focus-visible:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 rounded-sm px-1">
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white focus-visible:outline-none focus:ring-2 focus:ring-gray-900 dark:focus:ring-gray-100 rounded-sm p-1" aria-label="Cart">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}