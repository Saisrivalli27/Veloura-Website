import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu } from 'lucide-react';
import DesktopMegaMenu from './DesktopMegaMenu';
import MobileNavDrawer from './MobileNavDrawer';


export default function GlobalNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Determine if the current page is image-heavy at the top (like Home)
  const isImageHeavy = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Use transparent background when at the top of an image-heavy page, otherwise solid
  const navBackground = (isImageHeavy && !isScrolled)
    ? 'bg-transparent text-ivory'
    : 'bg-ivory text-ink-black border-b border-champagne/40 backdrop-blur-md';

  const logoColor = (isImageHeavy && !isScrolled) ? 'text-ivory' : 'text-ink-black';
  const iconColor = (isImageHeavy && !isScrolled) ? 'text-ivory hover:text-champagne' : 'text-ink-black hover:text-dusty-rose';

  return (
    <>
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ease-out ${navBackground}`}>
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Mobile Menu Button */}
            <div className="flex md:hidden flex-1">
              <button 
                onClick={() => setMobileMenuOpen(true)}
                className={`p-2 -ml-2 ${iconColor} transition-colors`}
              >
                <Menu size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Logo */}
            <div className="flex-1 md:flex-none flex justify-center md:justify-start">
              <Link to="/" className={`font-serif text-2xl md:text-3xl font-bold tracking-wider uppercase ${logoColor} transition-colors duration-300`}>
                Veloura
              </Link>
            </div>

            {/* Desktop Navigation */}
            <DesktopMegaMenu isImageHeavy={isImageHeavy} isScrolled={isScrolled} />

            {/* Icons */}
            <div className="flex flex-1 justify-end items-center space-x-4 md:space-x-6">
              <button aria-label="Search" className={`${iconColor} transition-colors`}>
                <Search size={22} strokeWidth={1.5} />
              </button>
              <Link to="/wishlist" aria-label="Wishlist" className={`hidden sm:block ${iconColor} transition-colors`}>
                <Heart size={22} strokeWidth={1.5} />
              </Link>
              <Link to="/login" aria-label="Account" className={`hidden sm:block ${iconColor} transition-colors`}>
                <User size={22} strokeWidth={1.5} />
              </Link>
              <Link to="/cart" aria-label="Cart" className={`${iconColor} transition-colors relative`}>
                <ShoppingBag size={22} strokeWidth={1.5} />
                <span className="absolute -top-1.5 -right-2 bg-dusty-rose text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-transparent">
                  0
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNavDrawer 
        isOpen={mobileMenuOpen} 
        onClose={() => setMobileMenuOpen(false)} 
      />
    </>
  );
}
