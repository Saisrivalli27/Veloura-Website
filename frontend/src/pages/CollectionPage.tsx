import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/products/ProductCard';

interface Collection {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
}

export default function CollectionPage() {
  const { slug } = useParams<{ slug: string }>();
  const [collection, setCollection] = useState<Collection | null>(null);
  
  // Mock products for the layout
  const products = [
    { id: '10000000-0000-4000-8000-000000000001', name: 'Signature Dress', slug: 'signature-dress', price: 4500, rating: 4.8, reviews: 24, image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop' },
    { id: '10000000-0000-4000-8000-000000000002', name: 'Elegant Blouse', slug: 'elegant-blouse', price: 2200, rating: 4.9, reviews: 18, image: 'https://images.unsplash.com/photo-1550614000-4b95d466f914?q=80&w=800&auto=format&fit=crop' },
    { id: '10000000-0000-4000-8000-000000000003', name: 'Classic Trousers', slug: 'classic-trousers', price: 3200, rating: 4.7, reviews: 56, image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop' },
  ];

  useEffect(() => {
    // Attempt to fetch collection details
    axios.get(`/api/collections/${slug}`)
      .then(res => setCollection(res.data))
      .catch(err => {
        console.error("Failed to fetch collection details, using fallback", err);
        setCollection({
          id: 1,
          name: slug?.replace('-', ' ').toUpperCase() || 'COLLECTION',
          slug: slug || '',
          description: 'A curated selection of our finest pieces.',
          imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop'
        });
      });
  }, [slug]);

  if (!collection) {
    return <div className="min-h-screen pt-20 flex items-center justify-center bg-ivory">Loading...</div>;
  }

  return (
    <div className="bg-ivory min-h-screen">
      {/* Collection Banner */}
      <div className="relative h-[40vh] md:h-[50vh] w-full flex items-center justify-center">
        <div className="absolute inset-0">
          <img 
            src={collection.imageUrl} 
            alt={collection.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-ink-black/40" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <h1 className="font-serif text-4xl md:text-6xl text-ivory mb-4">{collection.name}</h1>
          <p className="text-ivory/80 text-lg md:text-xl font-light">{collection.description}</p>
        </div>
      </div>

      {/* Collection Products */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Filters and Sort Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 border-b border-champagne/40 pb-6">
          <p className="text-ink-black/70 mb-4 md:mb-0">{products.length} Products</p>
          <div className="flex gap-4">
            <button className="text-sm font-medium uppercase tracking-wider text-ink-black hover:text-dusty-rose transition-colors">Filters</button>
            <button className="text-sm font-medium uppercase tracking-wider text-ink-black hover:text-dusty-rose transition-colors">Sort By</button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
