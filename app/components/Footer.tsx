export function Footer() {
  return (
    <footer className="bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center sm:text-left flex flex-col sm:flex-row justify-between items-center gap-6">
        <p className="text-sm leading-5 text-gray-500 dark:text-gray-400">
          &copy; {new Date().getFullYear()} Aegis Landing, Inc. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href="#" className="text-sm leading-5 text-gray-500 hover:text-gray-900 dark:hover:text-gray-50 transition-colors">
            About Us
          </a>
          <a href="#" className="text-sm leading-5 text-gray-500 hover:text-gray-900 dark:hover:text-gray-50 transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="text-sm leading-5 text-gray-500 hover:text-gray-900 dark:hover:text-gray-50 transition-colors">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}