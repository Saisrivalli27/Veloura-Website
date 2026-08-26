import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ShoppingBag } from 'lucide-react';

export default function OrderConfirmation() {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="min-h-screen bg-ivory pt-32 pb-24 flex items-center justify-center">
      <div className="max-w-xl w-full mx-auto px-4 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-serif text-ink-black mb-4">Order Confirmed</h1>
        
        <p className="text-ink-black/70 mb-8 text-lg">
          Thank you for your purchase! Your order <span className="font-bold text-ink-black">#{id?.slice(0,8)}</span> has been received and is being processed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/profile/orders"
            className="flex-1 sm:flex-none flex justify-center items-center gap-2 bg-ink-black text-ivory px-8 py-4 rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-ink-black/90 transition-colors"
          >
            <ShoppingBag size={16} />
            View Orders
          </Link>
          <Link 
            to="/shop"
            className="flex-1 sm:flex-none flex justify-center items-center bg-white border border-ink-black/20 text-ink-black px-8 py-4 rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-champagne/10 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
