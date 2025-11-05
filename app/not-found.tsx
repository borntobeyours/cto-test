import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="bg-gray-50 min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-[#10b981] mb-4">404</h1>
          <h2 className="text-4xl font-bold mb-4">Page Not Found</h2>
          <p className="text-xl text-gray-600 mb-8">
            Oops! The page you&apos;re looking for doesn&apos;t exist. It might have been moved or deleted.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-[#10b981] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#059669] transition-colors"
          >
            <Home className="w-5 h-5" />
            Go Home
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center justify-center gap-2 border-2 border-[#10b981] text-[#10b981] px-8 py-3 rounded-lg font-semibold hover:bg-[#10b981] hover:text-white transition-colors"
          >
            <Search className="w-5 h-5" />
            Search Products
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Link href="/category/electronics" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="text-4xl mb-2">📱</div>
            <h3 className="font-semibold">Electronics</h3>
          </Link>
          <Link href="/category/fashion" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="text-4xl mb-2">👕</div>
            <h3 className="font-semibold">Fashion</h3>
          </Link>
          <Link href="/category/home-living" className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
            <div className="text-4xl mb-2">🏠</div>
            <h3 className="font-semibold">Home & Living</h3>
          </Link>
        </div>
      </div>
    </main>
  );
}
