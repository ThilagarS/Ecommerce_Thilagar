const Footer = () => {
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">ShopNest</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">Smart shopping made simple.</p>
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <span>Call: +91 7695871421</span>
          <span className="mx-2">|</span>
          <span>Email: thilagar.ts2005@gmail.com</span>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">© 2026 ShopNest. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;
