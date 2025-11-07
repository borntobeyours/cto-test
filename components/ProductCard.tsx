import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviews: number;
  badge?: string;
  images: string[];
}

export default function ProductCard({
  name,
  slug,
  price,
  originalPrice,
  currency,
  rating,
  reviews,
  badge,
  images,
}: ProductCardProps) {
  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const getBadgeColor = (badgeType?: string) => {
    switch (badgeType) {
      case 'Sale':
        return 'bg-red-500';
      case 'New':
        return 'bg-blue-500';
      case 'Hot':
        return 'bg-orange-500';
      case 'Best Seller':
        return 'bg-purple-500';
      case 'Eco':
        return 'bg-green-600';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Link href={`/product/${slug}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <Image
            src={images[0]}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          />
          {badge && (
            <div
              className={`absolute top-2 left-2 ${getBadgeColor(badge)} text-white text-xs font-semibold px-2 py-1 rounded`}
            >
              {badge}
            </div>
          )}
          {discount > 0 && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
              -{discount}%
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 h-10">
            {name}
          </h3>
          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-500">({reviews})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-[#10b981]">
              {currency === 'USD' ? '$' : currency}
              {price.toFixed(2)}
            </span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                {currency === 'USD' ? '$' : currency}
                {originalPrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
