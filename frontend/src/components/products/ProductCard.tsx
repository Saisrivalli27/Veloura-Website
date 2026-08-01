import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group relative flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-champagne/10 mb-4">
        <Link to={`/product/${product.id}`}>
          <img 
            src={product.image} 
            alt={product.name} 
            className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        
        {/* Quick Actions overlay */}
        <div className="absolute bottom-4 left-0 w-full px-4 flex justify-between items-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <button className="bg-ivory/90 backdrop-blur-sm text-ink-black p-2 rounded-full hover:bg-ink-black hover:text-ivory transition-colors" aria-label="Add to wishlist">
            <Heart size={18} strokeWidth={1.5} />
          </button>
          <button className="bg-ink-black text-ivory flex-1 ml-3 py-2 text-sm font-medium tracking-wide flex justify-center items-center gap-2 hover:bg-ink-black/90 transition-colors">
            <ShoppingBag size={16} /> Quick Add
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1">
        <div className="flex justify-between items-start mb-1">
          <Link to={`/product/${product.id}`} className="text-sm font-medium text-ink-black hover:text-dusty-rose transition-colors line-clamp-1">
            {product.name}
          </Link>
          <span className="text-sm font-medium text-ink-black">₹{product.price}</span>
        </div>
        
        <div className="flex items-center gap-1 mt-auto">
          <Star size={12} className="text-dusty-rose fill-dusty-rose" />
          <span className="text-xs text-ink-black/60">{product.rating} ({product.reviews})</span>
        </div>
      </div>
    </div>
  );
}
