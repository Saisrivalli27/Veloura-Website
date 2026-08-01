import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DesktopMegaMenuProps {
  isImageHeavy: boolean;
  isScrolled: boolean;
}

export default function DesktopMegaMenu({ isImageHeavy, isScrolled }: DesktopMegaMenuProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const linkColor = (isImageHeavy && !isScrolled) 
    ? 'text-ivory hover:text-champagne' 
    : 'text-ink-black hover:text-dusty-rose';

  // Mega menu content config
  const menus = {
    clothing: {
      title: 'Clothing',
      links: [
        { name: 'Tops', path: '/shop?category=tops' },
        { name: 'Jeans', path: '/shop?category=jeans' },
        { name: 'Kurties', path: '/shop?category=kurties' },
        { name: 'Dresses', path: '/shop?category=dresses' },
        { name: 'Co-ord Sets', path: '/shop?category=co-ord-sets' },
      ],
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'
    },
    workwear: {
      title: 'Workwear',
      links: [
        { name: 'Blazers', path: '/shop?category=blazers' },
        { name: 'Formal Shirts', path: '/shop?category=formal-shirts' },
        { name: 'Trousers', path: '/shop?category=trousers' },
        { name: 'Office Dresses', path: '/shop?category=office-dresses' },
      ],
      image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop'
    }
  };

  return (
    <nav className="hidden md:flex items-center space-x-8 h-full" onMouseLeave={() => setActiveMenu(null)}>
      <Link to="/new-in" className={`text-sm font-medium transition-colors duration-300 ${linkColor}`}>
        New In
      </Link>
      
      {/* Clothing Dropdown */}
      <div 
        className="h-full flex items-center relative"
        onMouseEnter={() => setActiveMenu('clothing')}
      >
        <button className={`flex items-center space-x-1 text-sm font-medium transition-colors duration-300 ${linkColor}`}>
          <span>Clothing</span>
          <ChevronDown size={14} className={`transition-transform duration-300 ${activeMenu === 'clothing' ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Workwear Dropdown */}
      <div 
        className="h-full flex items-center relative"
        onMouseEnter={() => setActiveMenu('workwear')}
      >
        <button className={`flex items-center space-x-1 text-sm font-medium transition-colors duration-300 ${linkColor}`}>
          <span>Workwear</span>
          <ChevronDown size={14} className={`transition-transform duration-300 ${activeMenu === 'workwear' ? 'rotate-180' : ''}`} />
        </button>
      </div>

      <Link to="/collections" className={`text-sm font-medium transition-colors duration-300 ${linkColor}`}>
        Collections
      </Link>
      
      <Link to="/sale" className="text-sm font-medium text-[#B9878E] hover:text-ink-black transition-colors duration-300">
        Sale
      </Link>

      {/* Mega Menu Dropdown Container */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="absolute top-[100%] left-0 w-full bg-ivory border-b border-champagne shadow-lg overflow-hidden"
          >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
              <div className="flex gap-16">
                <div className="w-1/3">
                  <h3 className="font-serif text-xl mb-6 text-ink-black">{menus[activeMenu as keyof typeof menus].title}</h3>
                  <ul className="space-y-4">
                    {menus[activeMenu as keyof typeof menus].links.map((link) => (
                      <li key={link.name}>
                        <Link 
                          to={link.path} 
                          className="text-sm text-ink-black/70 hover:text-dusty-rose transition-colors"
                          onClick={() => setActiveMenu(null)}
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="w-2/3 hidden lg:block">
                  <div className="h-64 w-full relative group overflow-hidden bg-muted-taupe/20">
                    <img 
                      src={menus[activeMenu as keyof typeof menus].image} 
                      alt="Category highlight" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-ink-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span className="text-ivory font-serif text-xl tracking-wider border-b border-ivory pb-1">Shop Collection</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
