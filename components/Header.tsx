'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Search, ShoppingCart, User, Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="bg-[#10b981] text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-4">
              <span>📞 +1 (234) 567-8900</span>
              <span className="hidden md:inline">📧 support@hopestore.id</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/about" className="hover:underline">About</Link>
              <Link href="/contact" className="hover:underline">Contact</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="text-2xl font-bold text-[#10b981] flex items-center gap-2">
            <span className="text-3xl">🛒</span>
            HopeStore
          </Link>

          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
            <div className="flex w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#10b981]"
              />
              <button
                type="submit"
                className="bg-[#10b981] text-white px-6 py-2 rounded-r-lg hover:bg-[#059669] transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          <div className="flex items-center gap-4">
            <Link
              href="/auth/login"
              className="hidden md:flex items-center gap-2 hover:text-[#10b981] transition-colors"
            >
              <User className="w-5 h-5" />
              <span>Login</span>
            </Link>
            <Link
              href="/cart"
              className="relative flex items-center gap-2 hover:text-[#10b981] transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-[#ef4444] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <form onSubmit={handleSearch} className="md:hidden mt-4">
          <div className="flex w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#10b981]"
            />
            <button
              type="submit"
              className="bg-[#10b981] text-white px-6 py-2 rounded-r-lg hover:bg-[#059669] transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>
        </form>
      </div>

      <nav className="bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="hidden md:flex items-center gap-8 py-3">
            <Link href="/category/electronics" className="hover:text-[#10b981] transition-colors font-medium">
              Electronics
            </Link>
            <Link href="/category/fashion" className="hover:text-[#10b981] transition-colors font-medium">
              Fashion
            </Link>
            <Link href="/category/home-living" className="hover:text-[#10b981] transition-colors font-medium">
              Home & Living
            </Link>
            <Link href="/category/beauty-health" className="hover:text-[#10b981] transition-colors font-medium">
              Beauty & Health
            </Link>
            <Link href="/category/sports-outdoor" className="hover:text-[#10b981] transition-colors font-medium">
              Sports & Outdoor
            </Link>
            <Link href="/category/books-media" className="hover:text-[#10b981] transition-colors font-medium">
              Books & Media
            </Link>
          </div>

          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-3">
              <Link
                href="/auth/login"
                className="block py-2 hover:text-[#10b981] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                href="/category/electronics"
                className="block py-2 hover:text-[#10b981] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Electronics
              </Link>
              <Link
                href="/category/fashion"
                className="block py-2 hover:text-[#10b981] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Fashion
              </Link>
              <Link
                href="/category/home-living"
                className="block py-2 hover:text-[#10b981] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home & Living
              </Link>
              <Link
                href="/category/beauty-health"
                className="block py-2 hover:text-[#10b981] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Beauty & Health
              </Link>
              <Link
                href="/category/sports-outdoor"
                className="block py-2 hover:text-[#10b981] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sports & Outdoor
              </Link>
              <Link
                href="/category/books-media"
                className="block py-2 hover:text-[#10b981] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Books & Media
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
