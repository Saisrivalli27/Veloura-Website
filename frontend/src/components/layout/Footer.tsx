import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-ink-black text-ivory py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-serif text-2xl font-bold tracking-wider mb-4">VELOURA</h3>
            <p className="text-sm text-champagne mb-6">
              Confident feminine fashion for everyday, occasion, ethnic, casual, and professional wear.
            </p>
          </div>
          <div>
            <h4 className="font-medium mb-4 uppercase tracking-wider text-sm">Shop</h4>
            <ul className="space-y-2 text-sm text-champagne">
              <li><Link to="/shop" className="hover:text-dusty-rose transition-colors">All Clothing</Link></li>
              <li><Link to="/shop?category=new-in" className="hover:text-dusty-rose transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop?category=workwear" className="hover:text-dusty-rose transition-colors">Workwear</Link></li>
              <li><Link to="/shop?sale=true" className="hover:text-dusty-rose transition-colors">Sale</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4 uppercase tracking-wider text-sm">Support</h4>
            <ul className="space-y-2 text-sm text-champagne">
              <li><Link to="#" className="hover:text-dusty-rose transition-colors">Contact Us</Link></li>
              <li><Link to="#" className="hover:text-dusty-rose transition-colors">Shipping & Returns</Link></li>
              <li><Link to="#" className="hover:text-dusty-rose transition-colors">Size Guide</Link></li>
              <li><Link to="#" className="hover:text-dusty-rose transition-colors">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium mb-4 uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-sm text-champagne mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border border-champagne/30 text-ivory px-4 py-2 w-full focus:outline-none focus:border-dusty-rose text-sm placeholder:text-champagne/50"
              />
              <button type="submit" className="bg-ivory text-ink-black px-4 py-2 text-sm font-medium hover:bg-dusty-rose hover:text-ivory transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-champagne/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-champagne">
          <p>&copy; {new Date().getFullYear()} Veloura. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="#" className="hover:text-dusty-rose transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-dusty-rose transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
