import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  originalPrice?: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, removeFromCart, cart, restoreItem: restoreCartItem } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist, restoreItem: restoreWishlistItem } = useWishlist();
  const { showToast } = useToast();
  
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [error, setError] = useState('');

  const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
  const COLORS = [
    { name: 'Onyx Black', hex: '#1a1a1a' },
    { name: 'Ivory White', hex: '#fdfbf7' },
    { name: 'Midnight Navy', hex: '#1e293b' },
  ];
  const outOfStockSizes = SIZES.filter((_, idx) => (product.id.length + idx) % 5 === 0);

  const currentVariant = selectedSize && selectedColor ? `Size: ${selectedSize}, Color: ${selectedColor}` : undefined;
  const inCartItem = cart.find(item => item.productId === product.id && item.variant === currentVariant);
  const inCart = !!inCartItem && !!currentVariant;
  const inWishlist = isInWishlist(product.id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      const itemToRestore = { id: '', productId: product.id, name: product.name, price: product.price, image: product.image };
      removeFromWishlist(product.id);
      showToast({
        message: 'Removed from wishlist',
        type: 'info',
        action: {
          label: 'Undo',
          onClick: () => restoreWishlistItem(itemToRestore)
        }
      });
    } else {
      addToWishlist({ id: product.id, name: product.name, price: product.price, image: product.image });
      showToast({ message: 'Added to wishlist', type: 'success' });
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!selectedSize || !selectedColor) {
      setError('Select Size & Color');
      return;
    }
    setError('');
    
    if (inCartItem) {
      const itemToRestore = inCartItem;
      removeFromCart(inCartItem.id);
      showToast({
        message: 'Removed from bag',
        type: 'info',
        action: {
          label: 'Undo',
          onClick: () => restoreCartItem(itemToRestore)
        }
      });
    } else {
      addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, variant: currentVariant });
      showToast({ message: 'Added to bag', type: 'success' });
    }
  };

  return (
    <div className="group flex flex-col cursor-pointer w-full bg-[#F9F8F6] rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-premium transition-all duration-500 border border-champagne/50">
      
      {/* Image Container with strict Aspect Ratio */}
      <div className="relative aspect-[3/4] overflow-hidden w-full bg-champagne/10">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={product.image} 
            alt={product.name} 
            className="object-cover w-full h-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop';
            }}
          />
        </Link>
        
        {/* Wishlist Button - Top Right */}
        <button 
          onClick={handleWishlistToggle}
          className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110 ${inWishlist ? 'bg-dusty-rose text-white' : 'bg-white/90 backdrop-blur-md text-ink-black/70 hover:bg-white hover:text-dusty-rose'}`} 
          aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={16} strokeWidth={inWishlist ? 2.5 : 1.5} className={inWishlist ? 'fill-current' : 'transition-colors'} />
        </button>
        
        {/* Sale Badge */}
        {product.originalPrice && product.originalPrice > product.price && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-[#A34A42] text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-sm">
              {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
            </span>
          </div>
        )}
      </div>

      {/* Content Container (Fixed Height to maintain strict alignment) */}
      <div className="flex flex-col px-4 py-4 h-[250px] text-left">
        <div className="h-10">
          <Link to={`/product/${product.id}`} className="text-sm font-semibold tracking-wide text-ink-black hover:text-dusty-rose transition-colors line-clamp-2">
            {product.name}
          </Link>
        </div>
        
        <div className="flex items-center justify-between mt-1 h-4">
          <div className="flex items-center gap-1">
            <div className="flex items-center text-[#cfa45d]">
              <span className="text-[10px]">★</span>
              <span className="text-xs font-medium ml-1 text-muted-taupe">{product.rating}</span>
            </div>
            <span className="text-[10px] text-ink-black/40">({product.reviews})</span>
          </div>
        </div>

        <div className="flex flex-col mt-2 h-9 justify-center">
          <div className="flex items-baseline gap-2">
            <span className={`text-sm font-bold ${product.originalPrice && product.originalPrice > product.price ? 'text-[#A34A42]' : 'text-ink-black'}`}>
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-ink-black/40 line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>
          {product.originalPrice && product.originalPrice > product.price && (
            <div className="text-[10px] font-bold text-[#cfa45d] tracking-wide mt-0.5">
              YOU SAVE ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
            </div>
          )}
        </div>

        {/* Inline Variant Selectors */}
        <div className="mt-2 flex flex-col gap-2 h-[48px] relative z-10">
          <div className="flex justify-between items-center">
            <div className="flex gap-1.5">
              {COLORS.map(c => (
                <button
                  key={c.name}
                  onClick={(e) => { e.preventDefault(); setSelectedColor(c.name); setError(''); }}
                  className={`w-3.5 h-3.5 rounded-full transition-all ${selectedColor === c.name ? 'ring-1 ring-offset-1 ring-ink-black' : 'ring-1 ring-black/10 hover:ring-black/30'}`}
                  style={{ backgroundColor: c.hex }}
                  aria-label={c.name}
                />
              ))}
            </div>
            {error && <span className="text-[9px] font-bold text-[#A34A42] uppercase">{error}</span>}
          </div>
          
          <div className="flex gap-1">
            {SIZES.map(s => {
              const isOutOfStock = outOfStockSizes.includes(s);
              return (
                <button
                  key={s}
                  disabled={isOutOfStock}
                  onClick={(e) => { e.preventDefault(); setSelectedSize(s); setError(''); }}
                  className={`h-5 w-7 text-[9px] font-bold rounded flex items-center justify-center transition-all ${
                    isOutOfStock 
                      ? 'bg-ink-black/5 text-ink-black/20 cursor-not-allowed line-through'
                      : selectedSize === s 
                        ? 'bg-ink-black text-ivory' 
                        : 'bg-white border border-ink-black/20 text-ink-black hover:border-ink-black/50'
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <button 
          onClick={handleAddToCart}
          className={`w-full py-2 mt-auto rounded-lg text-[10px] font-semibold tracking-widest uppercase flex justify-center items-center gap-1.5 transition-all duration-300 relative z-10 ${inCart ? 'bg-ink-black/10 text-ink-black hover:bg-[#A34A42] hover:text-white shadow-sm' : 'bg-ink-black text-ivory hover:bg-muted-taupe hover:shadow-md'}`}
        >
          {inCart ? (
            <><Check size={14} /> Remove Variant</>
          ) : (
            <><ShoppingBag size={14} /> Add to Bag</>
          )}
        </button>
      </div>

    </div>
  );
}
