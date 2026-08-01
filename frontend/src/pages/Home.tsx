import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ExploreCollectionsSection from '../components/collections/ExploreCollectionsSection';
import ProductCard from '../components/products/ProductCard';

export default function Home() {
  const newArrivals = [
    { id: '1', name: 'Silk Blend Slip Dress', slug: 'silk-blend-slip-dress', price: 4500, rating: 4.8, reviews: 24, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop' },
    { id: '2', name: 'Tailored Linen Blazer', slug: 'tailored-linen-blazer', price: 6200, rating: 4.9, reviews: 18, image: 'https://images.unsplash.com/photo-1594938298596-70f56fb3cecb?q=80&w=800&auto=format&fit=crop' },
    { id: '3', name: 'High-Waist Wide Leg Trousers', slug: 'wide-leg-trousers', price: 3200, rating: 4.7, reviews: 56, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop' },
    { id: '4', name: 'Pleated Midi Skirt', slug: 'pleated-midi-skirt', price: 2800, rating: 4.5, reviews: 31, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=800&auto=format&fit=crop' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-ivory">
      {/* Premium Hero Section */}
      <section className="relative h-[70vh] lg:h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop" 
            alt="Veloura New Season Campaign"
            className="w-full h-full object-cover object-top animate-subtle-zoom"
          />
          {/* Subtle gradient overlay to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-ink-black/40 via-ink-black/20 to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-start pt-20">
          <span className="text-ivory text-xs font-semibold tracking-[0.3em] uppercase mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            The New Season
          </span>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-ivory leading-tight max-w-3xl mb-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Dress for the life you're creating.
          </h1>
          <p className="text-ivory/90 text-lg md:text-xl max-w-xl mb-10 animate-fade-in-up font-light" style={{ animationDelay: '0.5s' }}>
            Thoughtfully chosen pieces for every version of you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            <Link to="/new-in" className="bg-ink-black text-ivory px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-ivory hover:text-ink-black transition-colors duration-300 text-center">
              Shop New In
            </Link>
            <Link to="/collections" className="bg-transparent border border-ivory text-ivory px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-ivory hover:text-ink-black transition-colors duration-300 text-center">
              Explore Collections
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce-slow hidden md:flex">
          <span className="text-ivory/70 text-[10px] uppercase tracking-widest mb-2" style={{ writingMode: 'vertical-rl' }}>Scroll to explore</span>
          <div className="w-[1px] h-12 bg-ivory/40"></div>
        </div>
      </section>

      {/* Editorial Category Strip */}
      <section className="border-b border-champagne/40 bg-ivory">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-champagne/40 border-l border-r border-champagne/40">
            {['Everyday', 'Workwear', 'Occasion', 'Ethnic'].map((cat) => (
              <Link key={cat} to={`/shop?category=${cat.toLowerCase()}`} className="group py-8 flex flex-col items-center justify-center hover:bg-champagne/10 transition-colors">
                <span className="font-serif text-lg text-ink-black group-hover:text-dusty-rose transition-colors">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Collections */}
      <ExploreCollectionsSection />

      {/* New Arrivals Rail */}
      <section className="py-24 bg-ivory">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-ink-black mb-2">New Arrivals</h2>
              <p className="text-ink-black/60">Discover the latest additions to our collection.</p>
            </div>
            <Link to="/new-in" className="hidden md:flex items-center text-sm font-medium uppercase tracking-wider text-ink-black hover:text-dusty-rose transition-colors">
              View All <ArrowRight size={16} className="ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Split Image Campaign */}
      <section className="bg-ink-black text-ivory flex flex-col lg:flex-row">
        <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center items-start">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-champagne mb-6">The Office Icon</span>
          <h2 className="font-serif text-4xl lg:text-5xl mb-6 leading-tight">Mastering the art of professional elegance.</h2>
          <p className="text-champagne mb-10 max-w-md">Our new workwear collection blends sharp tailoring with feminine silhouettes, designed for the modern professional.</p>
          <Link to="/collections/office-icons" className="border border-ivory px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-ivory hover:text-ink-black transition-colors duration-300">
            Shop Workwear
          </Link>
        </div>
        <div className="lg:w-1/2 relative h-[50vh] lg:h-auto">
          <img 
            src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=1200&auto=format&fit=crop" 
            alt="Workwear Campaign"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </section>

    </div>
  );
}
