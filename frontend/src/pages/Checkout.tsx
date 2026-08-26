import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAddress, type Address } from '../context/AddressContext';
import { Check, CreditCard, MapPin, Plus, X } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { useRef } from 'react';

export default function Checkout() {
  const { cart, selectedCartCount, selectedCartTotal, clearCartLocally } = useCart();
  const { addresses, addAddress } = useAddress();
  const navigate = useNavigate();
  const { showToast } = useToast();
  
  const hasPlacedOrder = useRef(false);

  const selectedItems = cart.filter(item => item.selected !== false);
  const deliveryCharge = selectedCartTotal > 5000 ? 0 : 150;
  const totalPayable = selectedCartTotal + deliveryCharge;

  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cod' | 'card' | null>(null);
  
  // Payment Form States
  const [upiApp, setUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | null>(null);
  const [upiId, setUpiId] = useState('');
  const [cardData, setCardData] = useState({ name: '', number: '', expiry: '', cvv: '' });

  // Address Form State
  const [newAddress, setNewAddress] = useState<Omit<Address, 'id'>>({
    name: '', phone: '', email: '', house: '', street: '', city: '', state: '', pin: '', type: 'Home', isDefault: false
  });

  useEffect(() => {
    // If no items selected and not placed order, bounce back to cart
    if (selectedCartCount === 0 && !hasPlacedOrder.current) {
      navigate('/cart');
    }
  }, [selectedCartCount, navigate]);

  useEffect(() => {
    // Pre-select default address
    if (addresses.length > 0 && !selectedAddressId) {
      const defaultAddr = addresses.find(a => a.isDefault) || addresses[0];
      setSelectedAddressId(defaultAddr.id);
    }
  }, [addresses, selectedAddressId]);

  const handleAddAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const savedAddress = await addAddress(newAddress);
      if (savedAddress) {
        setSelectedAddressId(savedAddress.id);
        setShowAddressForm(false);
        setNewAddress({ name: '', phone: '', email: '', house: '', street: '', city: '', state: '', pin: '', type: 'Home', isDefault: false });
        showToast({ message: 'Address saved successfully', type: 'success' });
      }
    } catch (err: any) {
      showToast({ message: err.message, type: 'error' });
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) return showToast({ message: 'Please select a delivery address', type: 'error' });
    if (!paymentMethod) return showToast({ message: 'Please select a payment method', type: 'error' });
    
    if (paymentMethod === 'upi' && !upiId) {
      return showToast({ message: 'Please enter a valid UPI ID', type: 'error' });
    }

    // Minimal mock validation
    if (paymentMethod === 'card' && (cardData.number.length < 16 || cardData.cvv.length < 3)) {
      return showToast({ message: 'Please enter valid card details', type: 'error' });
    }

    try {
      const finalUpiId = paymentMethod === 'upi' ? upiId : 'test@upi';
      
      // Prevent the empty cart useEffect from redirecting us
      hasPlacedOrder.current = true;
      
      // Optimistic Update: instantly confirm and navigate to remove all perceived lag
      clearCartLocally();
      const optimisticOrderId = Math.random().toString(16).slice(2, 10).toUpperCase();
      navigate(`/order-confirmation/${optimisticOrderId}`);

      // Process backend silently in the background
      fetch('/api/orders/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          addressId: selectedAddressId,
          upiId: finalUpiId,
          totalAmount: totalPayable,
          paymentMethod: paymentMethod
        })
      }).catch(err => console.error('Background checkout failed:', err));

    } catch (err) {
      console.error(err);
    }
  };



  return (
    <div className="min-h-screen bg-ivory pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 relative">
        
        {/* Left Column - Forms */}
        <div className="lg:w-2/3 flex flex-col gap-8">
          <h1 className="text-3xl md:text-4xl font-serif text-ink-black">Checkout</h1>

          {/* Delivery Address Section */}
          <section className="bg-white rounded-2xl shadow-sm border border-ink-black/5 p-6 md:p-8">
            <h2 className="text-xl font-bold text-ink-black mb-6 flex items-center gap-2">
              <MapPin className="text-[#A34A42]" /> 1. Delivery Address
            </h2>

            {addresses.length > 0 ? (
              <div className="space-y-4 mb-6">
                {addresses.map(addr => (
                  <label key={addr.id} className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer transition-all ${selectedAddressId === addr.id ? 'border-ink-black bg-champagne/5' : 'border-ink-black/10 hover:border-ink-black/30'}`}>
                    <input 
                      type="radio" 
                      name="address" 
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                      className="mt-1 accent-ink-black"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-ink-black">{addr.name}</span>
                        <span className="bg-ink-black/10 text-ink-black text-[10px] uppercase tracking-wider px-2 py-0.5 rounded font-bold">{addr.type}</span>
                        {addr.isDefault && <span className="text-[#A34A42] text-[10px] font-bold uppercase tracking-wider ml-auto">Default</span>}
                      </div>
                      <p className="text-sm text-ink-black/70 mb-1">{addr.house}, {addr.street}</p>
                      <p className="text-sm text-ink-black/70 mb-2">{addr.city}, {addr.state} {addr.pin}</p>
                      <p className="text-sm font-semibold text-ink-black/80">{addr.phone}</p>
                    </div>
                  </label>
                ))}
              </div>
            ) : null}

            {!showAddressForm ? (
              <button 
                onClick={() => setShowAddressForm(true)}
                className="flex items-center gap-2 text-sm font-bold text-ink-black border border-ink-black/20 px-6 py-3 rounded-full hover:bg-ink-black hover:text-ivory transition-colors"
              >
                <Plus size={16} /> Add New Address
              </button>
            ) : (
              <form onSubmit={handleAddAddressSubmit} className="bg-champagne/10 p-6 rounded-xl border border-champagne/30 animate-in fade-in slide-in-from-top-4">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-ink-black">Add New Address</h3>
                  <button type="button" onClick={() => setShowAddressForm(false)} className="text-ink-black/50 hover:text-ink-black"><X size={20}/></button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input required placeholder="Full Name" value={newAddress.name} onChange={e => setNewAddress({...newAddress, name: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black w-full" />
                  <input required type="tel" pattern="^\+?[0-9. \(\)\-]{7,15}$" title="Invalid phone number" placeholder="Phone Number" value={newAddress.phone} onChange={e => setNewAddress({...newAddress, phone: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black w-full" />
                  <input required type="email" placeholder="Email" value={newAddress.email} onChange={e => setNewAddress({...newAddress, email: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black w-full md:col-span-2" />
                  
                  <input required placeholder="House / Flat No." value={newAddress.house} onChange={e => setNewAddress({...newAddress, house: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black w-full" />
                  <input required placeholder="Street / Locality" value={newAddress.street} onChange={e => setNewAddress({...newAddress, street: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black w-full" />
                  
                  <input required placeholder="City" value={newAddress.city} onChange={e => setNewAddress({...newAddress, city: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black w-full" />
                  <div className="grid grid-cols-2 gap-4">
                    <input required placeholder="State" value={newAddress.state} onChange={e => setNewAddress({...newAddress, state: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black w-full" />
                    <input required type="text" pattern="^[0-9]{5,6}$" title="Invalid PIN code (5-6 digits)" placeholder="PIN Code" value={newAddress.pin} onChange={e => setNewAddress({...newAddress, pin: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black w-full" />
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <span className="text-sm font-semibold text-ink-black">Save as:</span>
                  {(['Home', 'Work', 'Other'] as const).map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="type" checked={newAddress.type === type} onChange={() => setNewAddress({...newAddress, type})} className="accent-ink-black" />
                      <span className="text-sm">{type}</span>
                    </label>
                  ))}
                </div>
                
                <label className="flex items-center gap-2 cursor-pointer mb-6">
                  <input type="checkbox" checked={newAddress.isDefault} onChange={e => setNewAddress({...newAddress, isDefault: e.target.checked})} className="accent-ink-black" />
                  <span className="text-sm text-ink-black/80">Make this my default address</span>
                </label>

                <button type="submit" className="bg-ink-black text-ivory px-8 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-ink-black/80 transition-colors">
                  Save Address
                </button>
              </form>
            )}
          </section>

          {/* Payment Section */}
          <section className={`bg-white rounded-2xl shadow-sm border border-ink-black/5 p-6 md:p-8 transition-opacity ${!selectedAddressId ? 'opacity-50 pointer-events-none' : ''}`}>
            <h2 className="text-xl font-bold text-ink-black mb-6 flex items-center gap-2">
              <CreditCard className="text-[#A34A42]" /> 2. Payment Method
            </h2>

            <div className="space-y-4">
              
              {/* UPI */}
              <div className={`border rounded-xl transition-colors overflow-hidden ${paymentMethod === 'upi' ? 'border-ink-black' : 'border-ink-black/10'}`}>
                <label className="flex items-center gap-4 p-4 cursor-pointer bg-white z-10 relative">
                  <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="accent-ink-black" />
                  <span className="font-bold text-ink-black flex-1">UPI (Google Pay, PhonePe, Paytm)</span>
                  <img src="https://cdn-icons-png.flaticon.com/512/1000/1000063.png" alt="UPI" className="h-6 object-contain opacity-50" />
                </label>
                {paymentMethod === 'upi' && (
                  <div className="p-4 bg-champagne/5 border-t border-ink-black/5 animate-in slide-in-from-top-2">
                    <p className="text-sm font-semibold text-ink-black mb-3">Select your UPI App:</p>
                    <div className="flex gap-3 mb-4">
                      <button 
                        type="button"
                        onClick={() => setUpiApp('gpay')}
                        className={`flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition-all ${upiApp === 'gpay' ? 'border-ink-black bg-white shadow-sm font-bold text-ink-black' : 'border-ink-black/10 text-ink-black/70 hover:border-ink-black/30 bg-white/50'}`}
                      >
                        <img src="https://upload.wikimedia.org/wikipedia/commons/f/f2/Google_Pay_Logo.svg" alt="GPay" className="h-5 object-contain" />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setUpiApp('phonepe')}
                        className={`flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition-all ${upiApp === 'phonepe' ? 'border-ink-black bg-white shadow-sm font-bold text-ink-black' : 'border-ink-black/10 text-ink-black/70 hover:border-ink-black/30 bg-white/50'}`}
                      >
                        <img src="https://upload.wikimedia.org/wikipedia/commons/7/71/PhonePe_Logo.svg" alt="PhonePe" className="h-5 object-contain" />
                      </button>
                      <button 
                        type="button"
                        onClick={() => setUpiApp('paytm')}
                        className={`flex items-center justify-center gap-2 py-2 px-4 rounded-lg border transition-all ${upiApp === 'paytm' ? 'border-ink-black bg-white shadow-sm font-bold text-ink-black' : 'border-ink-black/10 text-ink-black/70 hover:border-ink-black/30 bg-white/50'}`}
                      >
                        <img src="https://upload.wikimedia.org/wikipedia/commons/2/24/Paytm_Logo_%28standalone%29.svg" alt="Paytm" className="h-4 object-contain" />
                      </button>
                    </div>

                    {upiApp && (
                      <div className="animate-in fade-in slide-in-from-top-2">
                        <p className="text-sm text-ink-black/70 mb-2">Enter your {upiApp === 'gpay' ? 'Google Pay' : upiApp === 'phonepe' ? 'PhonePe' : 'Paytm'} UPI ID:</p>
                        <div className="flex gap-2">
                          <input type="text" placeholder={`e.g. username@${upiApp === 'gpay' ? 'okicici' : upiApp === 'phonepe' ? 'ybl' : 'paytm'}`} value={upiId} onChange={e => setUpiId(e.target.value)} className="w-full p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black max-w-sm bg-white" />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Credit/Debit Card */}
              <div className={`border rounded-xl transition-colors overflow-hidden ${paymentMethod === 'card' ? 'border-ink-black' : 'border-ink-black/10'}`}>
                <label className="flex items-center gap-4 p-4 cursor-pointer bg-white z-10 relative">
                  <input type="radio" name="payment" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="accent-ink-black" />
                  <span className="font-bold text-ink-black flex-1">Credit / Debit Card</span>
                  <div className="flex gap-2">
                    <img src="https://cdn-icons-png.flaticon.com/512/196/196578.png" alt="Visa" className="h-4 opacity-50" />
                    <img src="https://cdn-icons-png.flaticon.com/512/196/196561.png" alt="Mastercard" className="h-4 opacity-50" />
                  </div>
                </label>
                {paymentMethod === 'card' && (
                  <div className="p-4 bg-champagne/5 border-t border-ink-black/5 animate-in slide-in-from-top-2">
                    <div className="grid grid-cols-2 gap-4 max-w-md">
                      <input placeholder="Cardholder Name" value={cardData.name} onChange={e => setCardData({...cardData, name: e.target.value})} className="col-span-2 p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black" />
                      <input placeholder="Card Number (0000 0000 0000 0000)" maxLength={19} value={cardData.number} onChange={e => setCardData({...cardData, number: e.target.value.replace(/[^0-9\s]/g, '')})} className="col-span-2 p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black tracking-widest" />
                      <input placeholder="MM/YY" maxLength={5} value={cardData.expiry} onChange={e => setCardData({...cardData, expiry: e.target.value})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black" />
                      <input type="password" placeholder="CVV" maxLength={4} value={cardData.cvv} onChange={e => setCardData({...cardData, cvv: e.target.value.replace(/\D/g,'')})} className="p-3 rounded-lg border border-ink-black/10 text-sm focus:outline-none focus:border-ink-black" />
                    </div>
                    <p className="text-[10px] text-ink-black/50 mt-3 flex items-center gap-1"><Check size={10}/> Your card details are securely processed and never stored.</p>
                  </div>
                )}
              </div>

              {/* COD */}
              <div className={`border rounded-xl transition-colors overflow-hidden ${paymentMethod === 'cod' ? 'border-ink-black' : 'border-ink-black/10'}`}>
                <label className="flex items-center gap-4 p-4 cursor-pointer bg-white z-10 relative">
                  <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-ink-black" />
                  <span className="font-bold text-ink-black flex-1">Cash on Delivery</span>
                </label>
                {paymentMethod === 'cod' && (
                  <div className="p-4 bg-champagne/5 border-t border-ink-black/5 animate-in slide-in-from-top-2">
                    <p className="text-sm font-semibold text-[#A34A42]">Please note: A nominal fee of ₹50 may apply to COD orders.</p>
                  </div>
                )}
              </div>

            </div>
          </section>

        </div>

        {/* Right Column - Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-lg shadow-ink-black/5 border border-ink-black/5 p-6 md:p-8 sticky top-24">
            <h2 className="text-xl font-bold text-ink-black mb-6">Order Summary</h2>
            
            <div className="max-h-[40vh] overflow-y-auto pr-2 mb-6 space-y-4 scrollbar-thin scrollbar-thumb-ink-black/10">
              {selectedItems.map(item => (
                <div key={item.id} className="flex gap-4 items-center">
                  <div className="w-16 h-20 bg-champagne/10 rounded overflow-hidden shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop';
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-ink-black truncate">{item.name}</h4>
                    {item.variant && <p className="text-[10px] text-ink-black/60 font-medium mb-0.5">{item.variant.replace('Size: ', '').replace('Color: ', '')}</p>}
                    <p className="text-[11px] text-ink-black/60">Qty: {item.quantity}</p>
                    <p className="text-sm font-bold mt-1 text-ink-black">₹{(item.price * item.quantity).toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 text-sm mb-6 border-y border-ink-black/10 py-6">
              <div className="flex justify-between text-ink-black/70">
                <span>Subtotal ({selectedCartCount} items)</span>
                <span>₹{selectedCartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-ink-black/70">
                <span>Shipping</span>
                <span className={deliveryCharge === 0 ? 'text-[#A34A42] font-bold uppercase text-xs' : ''}>
                  {deliveryCharge === 0 ? 'Free' : `₹${deliveryCharge}`}
                </span>
              </div>
              {deliveryCharge > 0 && (
                <p className="text-[10px] text-ink-black/50 text-right">Add items worth ₹{(5000 - selectedCartTotal).toLocaleString('en-IN')} more for FREE shipping.</p>
              )}
            </div>
            
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-ink-black">Total Payable</span>
              <span className="text-2xl font-bold text-ink-black">₹{totalPayable.toLocaleString('en-IN')}</span>
            </div>
            
            <button 
              onClick={handlePlaceOrder}
              disabled={!selectedAddressId || !paymentMethod}
              className={`w-full py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase flex justify-center items-center gap-2 transition-all shadow-md ${selectedAddressId && paymentMethod ? 'bg-[#A34A42] text-white hover:bg-[#8c3d36] hover:shadow-lg' : 'bg-ink-black/10 text-ink-black/40 cursor-not-allowed'}`}
            >
              Place Order — ₹{totalPayable.toLocaleString('en-IN')}
            </button>
            
          </div>
        </div>

      </div>
    </div>
  );
}
