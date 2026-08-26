import { Link } from 'react-router-dom';
import { Heart, X, ShoppingBag } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

export default function Wishlist() {
  const { wishlist, removeFromWishlist, wishlistCount, restoreItem: restoreWishlistItem } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleRemove = (item: any) => {
    removeFromWishlist(item.productId);
    showToast({
      message: 'Removed from wishlist',
      type: 'info',
      action: {
        label: 'Undo',
        onClick: () => restoreWishlistItem(item)
      }
    });
  };

  const handleMoveToCart = (item: any) => {
    addToCart({ id: item.productId, name: item.name, price: item.price, image: item.image });
    removeFromWishlist(item.productId);
    showToast({ message: 'Moved to bag', type: 'success' });
  };

  if (wishlistCount === 0) {
    return (
      <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-champagne/20 rounded-full flex items-center justify-center mb-6 text-dusty-rose">
          <Heart size={48} strokeWidth={1} />
        </div>
        <h1 className="text-3xl font-serif text-ink-black mb-4">Your wishlist is empty</h1>
        <p className="text-ink-black/60 mb-8 text-center max-w-md">Save your favorite items here to review them later or add them to your bag.</p>
        <Link to="/shop" className="bg-ink-black text-ivory px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-ink-black/80 transition-colors">
          Explore Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-ink-black mb-4">Your Wishlist</h1>
          <p className="text-ink-black/60">{wishlistCount} {wishlistCount === 1 ? 'item' : 'items'} saved</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 lg:gap-6">
          {wishlist.map((item) => (
            <div key={item.id} className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 border border-ink-black/5 h-full">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Link to={`/product/${item.productId}`} className="block w-full h-full">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105" 
                  />
                </Link>
                
                <button 
                  onClick={() => handleRemove(item)}
                  className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-ink-black hover:bg-white hover:text-dusty-rose shadow-sm transition-all"
                  aria-label="Remove from wishlist"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-col flex-1 p-5 text-center items-center justify-between">
                <div>
                  <Link to={`/product/${item.productId}`} className="font-serif text-lg text-ink-black hover:text-muted-taupe transition-colors mb-2 line-clamp-2">
                    {item.name}
                  </Link>
                  <span className="text-sm font-bold text-ink-black mb-6 block">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                </div>
                
                <button 
                  onClick={() => handleMoveToCart(item)}
                  className="w-full border border-ink-black text-ink-black py-3 rounded-full text-xs font-bold tracking-[0.2em] uppercase flex justify-center items-center gap-2 hover:bg-ink-black hover:text-ivory transition-colors duration-300"
                >
                  <ShoppingBag size={14} /> Move to Bag
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
