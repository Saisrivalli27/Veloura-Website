import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

export interface CartItem {
  id: string; // unique cart entry ID
  productId: string;
  variant?: string; // e.g. "Size: M"
  name: string;
  price: number;
  image: string;
  quantity: number;
  selected?: boolean;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: { id: string, name: string, price: number, image: string, variant?: string, quantity?: number }) => Promise<boolean>;
  removeFromCart: (cartItemId: string) => Promise<boolean>;
  updateQuantity: (cartItemId: string, quantity: number) => Promise<boolean>;
  toggleSelection: (cartItemId: string) => void;
  toggleAllSelection: (selected: boolean) => void;
  removeSelectedItems: () => Promise<boolean>;
  restoreItem: (item: CartItem) => Promise<boolean>;
  cartCount: number;
  cartTotal: number;
  selectedCartCount: number;
  selectedCartTotal: number;
  clearCartLocally: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const LOCAL_STORAGE_KEY = 'veloura_guest_cart';

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { isAuthenticated } = useAuth();
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      try {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (stored) {
          setCart(JSON.parse(stored));
        } else {
          setCart([]);
        }
      } catch (e) {
        setCart([]);
      }
    }
    setIsLoaded(true);
  }, [isAuthenticated]);

  // Sync to local storage whenever cart changes if NOT authenticated
  useEffect(() => {
    if (isLoaded && !isAuthenticated) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(cart));
    }
  }, [cart, isLoaded, isAuthenticated]);

  const fetchCart = async () => {
    try {
      const response = await axios.get('/api/cart?t=' + new Date().getTime());
      const data = response.data;
      // Partition items: selected on top, unselected on bottom, maintaining relative order
      const selectedItems = data.filter((item: CartItem) => item.selected !== false);
      const unselectedItems = data.filter((item: CartItem) => item.selected === false);
      setCart([...selectedItems, ...unselectedItems]);
    } catch (e) {
      console.error('Failed to load cart from backend', e);
    }
  };

  const addToCart = async (product: { id: string, name: string, price: number, image: string, variant?: string, quantity?: number }): Promise<boolean> => {
    const tempId = `temp_${Date.now()}_${Math.random()}`;
    const optimisticItem: CartItem = {
      id: tempId,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      variant: product.variant,
      quantity: product.quantity || 1,
      selected: true
    };
    
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.productId === product.id && item.variant === product.variant);
      if (existingIdx >= 0) {
        const newArr = [...prev];
        newArr[existingIdx] = { ...newArr[existingIdx], quantity: newArr[existingIdx].quantity + (product.quantity || 1) };
        return newArr;
      }
      return [optimisticItem, ...prev]; // Add to top usually
    });

    if (!isAuthenticated) return true;

    try {
      await axios.post('/api/cart/add', {
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: product.variant,
        quantity: product.quantity || 1,
        selected: true
      });
      fetchCart(); // background sync
      return true;
    } catch (e) {
      console.error('Failed to add to cart', e);
      fetchCart(); // revert state
      return false;
    }
  };

  const removeFromCart = async (cartItemId: string): Promise<boolean> => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
    
    if (!isAuthenticated) return true;
    
    // If it's a temp ID, we can't delete it from backend yet, just wait for sync
    if (cartItemId.startsWith('temp_')) return true;

    try {
      await axios.delete(`/api/cart/remove?cartItemId=${cartItemId}`);
      fetchCart(); // background sync
      return true;
    } catch (e) {
      console.error('Failed to remove from cart', e);
      fetchCart(); // revert state
      return false;
    }
  };

  const restoreItem = async (item: CartItem): Promise<boolean> => {
    return await addToCart({
      id: item.productId,
      name: item.name,
      price: item.price,
      image: item.image,
      variant: item.variant,
      quantity: item.quantity
    });
  };

  const updateQuantity = async (cartItemId: string, quantity: number): Promise<boolean> => {
    if (quantity <= 0) {
      return await removeFromCart(cartItemId);
    }
    
    setCart(prev => prev.map(item => item.id === cartItemId ? { ...item, quantity } : item));
    
    if (!isAuthenticated) return true;
    
    if (cartItemId.startsWith('temp_')) return true;

    try {
      await axios.put('/api/cart/update', { cartItemId, quantity });
      fetchCart(); // background sync
      return true;
    } catch (e) {
      console.error('Failed to update quantity', e);
      fetchCart(); // revert state
      return false;
    }
  };

  const toggleSelection = async (cartItemId: string) => {
    let newSelectedState = true;
    
    // Optimistic UI update with exact array repositioning rules
    setCart(prev => {
      const itemIndex = prev.findIndex(item => item.id === cartItemId);
      if (itemIndex === -1) return prev;
      
      const item = prev[itemIndex];
      newSelectedState = !(item.selected !== false);
      
      const newArr = [...prev];
      newArr.splice(itemIndex, 1);
      
      const updatedItem = { ...item, selected: newSelectedState };
      
      let insertIdx = newArr.findIndex(i => i.selected === false);
      if (insertIdx === -1) insertIdx = newArr.length;
      newArr.splice(insertIdx, 0, updatedItem);
      
      return newArr;
    });

    if (!isAuthenticated) return;

    try {
      await axios.put('/api/cart/select', { cartItemId, selected: newSelectedState });
    } catch (e) {
      console.error('Failed to save selection state', e);
    }
  };

  const toggleAllSelection = async (selected: boolean) => {
    setCart(prev => prev.map(item => ({ ...item, selected })));
    
    if (!isAuthenticated) return;
    
    try {
      await Promise.all(cart.map(item => 
        axios.put('/api/cart/select', { cartItemId: item.id, selected })
      ));
    } catch (e) {
      console.error('Failed to toggle all', e);
    }
  };

  const removeSelectedItems = async (): Promise<boolean> => {
    const selectedItems = cart.filter(item => item.selected);
    
    // optimistic update
    setCart(prev => prev.filter(item => !item.selected));

    if (!isAuthenticated) return true;

    try {
      for (const item of selectedItems) {
        if (!item.id.startsWith('temp_')) {
          await axios.delete(`/api/cart/remove?cartItemId=${item.id}`);
        }
      }
      await fetchCart();
      return true;
    } catch (e) {
      console.error('Failed to remove selected items', e);
      fetchCart(); // revert on failure
      return false;
    }
  };
  
  const clearCartLocally = () => {
    setCart([]);
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + ((item.price || 0) * item.quantity), 0);
  
  const selectedCartCount = cart.filter(item => item.selected !== false).reduce((total, item) => total + item.quantity, 0);
  const selectedCartTotal = cart.filter(item => item.selected !== false).reduce((total, item) => total + ((item.price || 0) * item.quantity), 0);

  return (
    <CartContext.Provider value={{ 
      cart, addToCart, removeFromCart, updateQuantity, 
      toggleSelection, toggleAllSelection, removeSelectedItems, restoreItem,
      cartCount, cartTotal, selectedCartCount, selectedCartTotal, clearCartLocally 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
