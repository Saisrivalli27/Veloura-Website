import { useEffect, useState } from 'react';
import axios from 'axios';
import { Package, Clock } from 'lucide-react';
import { useToast } from '../context/ToastContext';

interface OrderItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  variant: string;
  quantity: number;
}

interface Order {
  id: string;
  totalAmount: number;
  status: string;
  createdAt: string;
  items?: OrderItem[];
}

export default function ProfileOrders() {
  const { showToast } = useToast();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get('/api/orders');
        setOrders(response.data);
      } catch (err) {
        console.error('Failed to load orders', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleClearHistory = async () => {
    setIsClearing(true);
    try {
      await axios.delete('/api/orders');
      setOrders(prev => prev.filter(order => order.status !== 'DELIVERED'));
      setShowConfirm(false);
      showToast({ message: 'Delivered orders cleared successfully.', type: 'success' });
    } catch (err: any) {
      if (err.response && err.response.data && err.response.data.message) {
        showToast({ message: err.response.data.message, type: 'error' });
      } else {
        console.error('Failed to clear history', err);
      }
      setShowConfirm(false);
    } finally {
      setIsClearing(false);
    }
  };

  if (loading) {
    return <div className="animate-pulse flex space-x-4"><div className="flex-1 space-y-6 py-1"><div className="h-2 bg-slate-200 rounded"></div><div className="space-y-3"><div className="grid grid-cols-3 gap-4"><div className="h-2 bg-slate-200 rounded col-span-2"></div><div className="h-2 bg-slate-200 rounded col-span-1"></div></div><div className="h-2 bg-slate-200 rounded"></div></div></div></div>;
  }

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <Package className="mx-auto h-12 w-12 text-ink-black/20 mb-4" />
        <h3 className="text-lg font-bold text-ink-black mb-2">No orders yet</h3>
        <p className="text-ink-black/60 text-sm">When you place orders, they will appear here.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-end mb-6">
        <h2 className="text-2xl font-serif text-ink-black">My Orders</h2>
        {!showConfirm ? (
          <button 
            onClick={() => setShowConfirm(true)}
            className="text-xs font-bold uppercase tracking-widest text-[#A34A42] hover:text-[#8c3d36] transition-colors border border-transparent hover:border-[#A34A42] px-3 py-1.5 rounded-full"
          >
            Clear History
          </button>
        ) : (
          <div className="flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-300">
            <span className="text-xs font-bold text-ink-black/60">Are you sure?</span>
            <button 
              onClick={() => setShowConfirm(false)}
              disabled={isClearing}
              className="text-xs font-bold uppercase tracking-widest text-ink-black/60 hover:text-ink-black transition-colors px-3 py-1.5"
            >
              Cancel
            </button>
            <button 
              onClick={handleClearHistory}
              disabled={isClearing}
              className="text-xs font-bold uppercase tracking-widest bg-[#A34A42] text-ivory hover:bg-[#8c3d36] transition-colors px-4 py-1.5 rounded-full flex items-center gap-2"
            >
              {isClearing ? 'Clearing...' : 'Yes, Delete'}
            </button>
          </div>
        )}
      </div>
      <div className="space-y-6">
        {orders.map(order => (
          <div key={order.id} className="border border-champagne/40 rounded-xl p-6 hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 pb-4 border-b border-champagne/40 gap-4">
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">Order #{order.id.slice(0, 8)}</p>
                <div className="flex items-center gap-2 text-sm text-ink-black">
                  <Clock size={14} className="text-ink-black/50" />
                  {new Date(order.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-lg font-bold text-ink-black mb-1">₹{order.totalAmount.toLocaleString('en-IN')}</p>
                <span className="inline-block px-3 py-1 bg-[#234e3b]/10 text-[#234e3b] text-[10px] font-bold tracking-widest uppercase rounded-full">
                  {order.status}
                </span>
              </div>
            </div>
            <div className="text-sm text-ink-black/70 mb-4">
              Your order is {order.status.toLowerCase()}. You will receive an email update once it ships.
            </div>
            
            {order.items && order.items.length > 0 && (
              <div className="border-t border-champagne/40 pt-4 mt-4 space-y-4">
                <h4 className="text-sm font-bold text-ink-black">Order Items</h4>
                <div className="space-y-3">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-md overflow-hidden bg-[#faf9f6] flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-ink-black truncate">{item.name}</p>
                        <p className="text-xs text-ink-black/60">{item.variant ? `${item.variant} • ` : ''}Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-ink-black">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
