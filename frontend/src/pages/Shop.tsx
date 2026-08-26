import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCarousel from '../components/products/ProductCarousel';
import ProductCard from '../components/products/ProductCard';
import { shopCategories, searchProducts } from '../data/mockData';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  const searchQuery = searchParams.get('q');
  const categoryParam = searchParams.get('category');
  const departmentParam = searchParams.get('department');
  const activeFilter = categoryParam ? (shopCategories.find(c => c.id === categoryParam) ? categoryParam : 'all') : 'all';

  const handleFilterSelect = (id: string) => {
    setIsDropdownOpen(false);
    searchParams.delete('department');
    searchParams.delete('q'); // Clear search query when selecting a category
    if (id === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', id);
    }
    setSearchParams(searchParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryParam]);

  const displayedCategories = shopCategories.filter(c => {
    if (departmentParam) return c.department === departmentParam;
    if (activeFilter !== 'all') return c.id === activeFilter;
    return true;
  });

  const searchResults = searchQuery ? searchProducts(searchQuery) : [];

  return (
    <div className="bg-ivory min-h-screen pt-16 md:pt-20"> 
      
      {/* Header Banner */}
      <div className="relative w-full h-[15vh] md:h-[20vh] bg-ink-black flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2000&auto=format&fit=crop" 
          alt="Shop Header" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-ink-black/40" />
        <h1 className="relative z-10 text-4xl md:text-5xl lg:text-6xl font-serif text-ivory tracking-wider uppercase">
          {searchQuery ? `Search: ${searchQuery}` : activeFilter === 'all' ? 'Shop All' : shopCategories.find(c => c.id === activeFilter)?.title}
        </h1>
      </div>

      {/* Sticky Inner Navigation Bar */}
      <div className="sticky top-[64px] md:top-[80px] z-40 bg-ivory border-b border-ink-black/10 shadow-sm w-full transition-all">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-12 md:h-14 flex items-center justify-between">
          
          {/* Left Horizontal Navbar (Scrollable) */}
          <div className="flex-1 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex items-center space-x-6 md:space-x-8 text-[11px] md:text-xs font-bold tracking-[0.15em] whitespace-nowrap">
            <button 
              onClick={() => handleFilterSelect('all')}
              className={`transition-colors py-2 uppercase ${activeFilter === 'all' ? 'text-dusty-rose' : 'text-ink-black/60 hover:text-ink-black'}`}
            >
              ALL
            </button>
            {shopCategories
              .filter(cat => !departmentParam || cat.department === departmentParam)
              .map(cat => (
              <button 
                key={cat.id}
                onClick={() => handleFilterSelect(cat.id)}
                className={`transition-colors py-2 uppercase ${activeFilter === cat.id ? 'text-dusty-rose' : 'text-ink-black/60 hover:text-ink-black'}`}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative ml-8 shrink-0">
            <button 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 bg-ink-black/5 hover:bg-ink-black/10 border border-ink-black/10 text-ink-black text-[10px] md:text-xs font-bold tracking-widest uppercase rounded-sm transition-colors"
            >
              Navigate <ChevronDown size={14} className={`transform transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {isDropdownOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="absolute right-0 mt-2 w-56 max-h-[60vh] overflow-y-auto bg-ivory border border-ink-black/10 shadow-2xl z-50 rounded-sm"
                >
                  <div className="py-2">
                    <button 
                      onClick={() => handleFilterSelect('all')}
                      className={`block w-full text-left px-4 py-3 text-xs tracking-wider uppercase transition-colors ${activeFilter === 'all' ? 'text-dusty-rose bg-ink-black/5' : 'text-ink-black/70 hover:bg-ink-black/5 hover:text-ink-black'}`}
                    >
                      All
                    </button>
                    {shopCategories
                      .filter(cat => !departmentParam || cat.department === departmentParam)
                      .map(collection => (
                      <button 
                        key={collection.id}
                        onClick={() => handleFilterSelect(collection.id)}
                        className={`block w-full text-left px-4 py-3 text-xs tracking-wider uppercase transition-colors ${activeFilter === collection.id ? 'text-dusty-rose bg-ink-black/5' : 'text-ink-black/70 hover:bg-ink-black/5 hover:text-ink-black'}`}
                      >
                        {collection.title}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>

      {/* Main Content Sections - Compact Layout */}
      <div className={`max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6 space-y-6`}>
        
        {searchQuery ? (
          <section className="animate-in fade-in duration-700 slide-in-from-bottom-4">
            <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-2 border-b border-champagne/40 pb-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-serif text-ink-black tracking-wide">Search Results</h2>
              </div>
              <p className="text-ink-black/60 text-xs font-bold uppercase tracking-wider">
                {searchResults.length} Products Found
              </p>
            </div>
            
            {searchResults.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-xl font-serif text-ink-black">No products found matching "{searchQuery}"</p>
                <button 
                  onClick={() => handleFilterSelect('all')}
                  className="mt-6 bg-ink-black text-ivory px-6 py-3 text-xs font-bold tracking-widest uppercase hover:bg-[#cfa45d] transition-colors"
                >
                  View All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                {searchResults.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </section>
        ) : activeFilter === 'all' ? (
          displayedCategories.map(collection => (
            <div key={collection.id} id={collection.id} className="scroll-mt-[120px] animate-in fade-in duration-700 slide-in-from-bottom-4">
              <ProductCarousel 
                title={collection.title} 
                products={collection.items} 
                onViewAll={() => handleFilterSelect(collection.id)} 
              />
            </div>
          ))
        ) : (
          /* If a specific category is selected, render a full grid */
          displayedCategories.map(collection => (
            <section key={collection.id} id={collection.id} className="scroll-mt-[120px] animate-in fade-in duration-700 slide-in-from-bottom-4">
              <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-2 border-b border-champagne/40 pb-4">
                <div>
                  <h2 className="text-2xl md:text-3xl font-serif text-ink-black tracking-wide">{collection.title}</h2>
                </div>
                <p className="text-ink-black/60 text-xs font-bold uppercase tracking-wider">
                  {collection.items.length} Products
                </p>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
                {collection.items.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>

    </div>
  );
}
