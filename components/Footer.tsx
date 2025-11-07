import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">🛒</span>
              HopeStore
            </h3>
            <p className="text-sm mb-4">
              Your trusted online marketplace for quality products at great prices. 
              Shop with confidence and enjoy fast, reliable delivery.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-[#10b981] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#10b981] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#10b981] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-[#10b981] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-[#10b981] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#10b981] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#10b981] transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-[#10b981] transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-[#10b981] transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/category/electronics" className="hover:text-[#10b981] transition-colors">
                  Electronics
                </Link>
              </li>
              <li>
                <Link href="/category/fashion" className="hover:text-[#10b981] transition-colors">
                  Fashion
                </Link>
              </li>
              <li>
                <Link href="/category/home-living" className="hover:text-[#10b981] transition-colors">
                  Home & Living
                </Link>
              </li>
              <li>
                <Link href="/category/beauty-health" className="hover:text-[#10b981] transition-colors">
                  Beauty & Health
                </Link>
              </li>
              <li>
                <Link href="/category/sports-outdoor" className="hover:text-[#10b981] transition-colors">
                  Sports & Outdoor
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <p className="flex items-start gap-2">
                  <span>📍</span>
                  <span>123 Commerce Street<br />New York, NY 10001</span>
                </p>
              </li>
              <li>
                <p className="flex items-center gap-2">
                  <span>📞</span>
                  <span>+1 (234) 567-8900</span>
                </p>
              </li>
              <li>
                <p className="flex items-center gap-2">
                  <span>📧</span>
                  <span>support@hopestore.id</span>
                </p>
              </li>
              <li>
                <p className="flex items-center gap-2">
                  <span>🕐</span>
                  <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} HopeStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
