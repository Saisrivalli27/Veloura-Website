import React from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNavDrawer({ isOpen, onClose }: MobileNavDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-ink-black/40 z-[60] backdrop-blur-sm"
            onClick={onClose}
          />
          
          {/* Drawer */}
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3, ease: 'easeOut' }}
            className="fixed inset-y-0 left-0 w-[85%] max-w-md bg-ivory z-[70] shadow-2xl flex flex-col h-full overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-champagne">
              <span className="font-serif text-xl tracking-wider uppercase text-ink-black">Veloura</span>
              <button onClick={onClose} className="p-2 text-ink-black hover:text-dusty-rose transition-colors">
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 py-6 px-4 space-y-6">
              <div className="space-y-4">
                <Link to="/new-in" onClick={onClose} className="block text-lg font-medium text-ink-black">New In</Link>
                <Link to="/sale" onClick={onClose} className="block text-lg font-medium text-dusty-rose">Sale</Link>
              </div>
              
              <div className="h-px bg-champagne/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-taupe">Clothing</h3>
                <ul className="space-y-3 pl-2">
                  <li><Link to="/shop?category=tops" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Tops <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=jeans" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Jeans <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=kurties" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Kurties <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=dresses" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Dresses <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=co-ord-sets" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Co-ord Sets <ChevronRight size={16} className="text-champagne"/></Link></li>
                </ul>
              </div>

              <div className="h-px bg-champagne/50" />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-taupe">Workwear</h3>
                <ul className="space-y-3 pl-2">
                  <li><Link to="/shop?category=blazers" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Blazers <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=formal-shirts" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Formal Shirts <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=trousers" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Trousers <ChevronRight size={16} className="text-champagne"/></Link></li>
                  <li><Link to="/shop?category=office-dresses" onClick={onClose} className="text-ink-black/80 flex justify-between items-center">Office Dresses <ChevronRight size={16} className="text-champagne"/></Link></li>
                </ul>
              </div>

              <div className="h-px bg-champagne/50" />

              <div className="space-y-4">
                <Link to="/collections" onClick={onClose} className="block text-lg font-medium text-ink-black flex justify-between items-center">
                  Explore Collections <ChevronRight size={20} className="text-champagne"/>
                </Link>
              </div>

            </div>

            {/* Footer */}
            <div className="p-6 bg-champagne/10 mt-auto border-t border-champagne">
              <div className="space-y-4">
                <Link to="/login" onClick={onClose} className="block text-center bg-ink-black text-ivory py-3 text-sm font-medium tracking-wider uppercase">Log In / Register</Link>
                <div className="flex justify-between text-sm text-ink-black/60 pt-4 border-t border-champagne/50">
                  <Link to="/wishlist" onClick={onClose}>Wishlist</Link>
                  <Link to="#" onClick={onClose}>Help & FAQ</Link>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
