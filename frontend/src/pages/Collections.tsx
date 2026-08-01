import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import axios from 'axios';

interface Collection {
  id: number;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
}

// Temporary fallback data if backend is not running
const fallbackCollections: Collection[] = [
  {
    id: 1,
    name: 'The Everyday Edit',
    slug: 'everyday-edit',
    description: 'Effortless style for your daily life.',
    imageUrl: 'https://images.unsplash.com/photo-1550614000-4b95d466f914?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'Office Icons',
    slug: 'office-icons',
    description: 'Power dressing, redefined.',
    imageUrl: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Evening Muse',
    slug: 'evening-muse',
    description: 'For nights to remember.',
    imageUrl: 'https://images.unsplash.com/photo-1566207455823-74e144cb1a3a?q=80&w=800&auto=format&fit=crop'
  }
];

export default function Collections() {
  const [collections, setCollections] = useState<Collection[]>(fallbackCollections);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Attempt to fetch from backend
    axios.get('http://localhost:8080/api/collections')
      .then(res => {
        if (res.data && res.data.length > 0) {
          setCollections(res.data);
        }
      })
      .catch(err => console.error("Failed to fetch collections, using fallback", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-20 bg-ivory min-h-screen">
      {/* Header */}
      <div className="py-16 text-center max-w-3xl mx-auto px-4">
        <h1 className="font-serif text-5xl md:text-6xl text-ink-black mb-6">Collections</h1>
        <p className="text-ink-black/70 text-lg">
          Discover our thoughtfully curated edits. Each collection is designed to capture a distinct mood and occasion.
        </p>
      </div>

      {/* Collections Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collections.map((collection) => (
            <Link 
              key={collection.id} 
              to={`/collections/${collection.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden bg-muted-taupe/20"
            >
              <img 
                src={collection.imageUrl} 
                alt={collection.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink-black/20 group-hover:bg-ink-black/40 transition-colors duration-500" />
              
              <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end text-ivory">
                <h2 className="font-serif text-3xl md:text-4xl mb-3">{collection.name}</h2>
                <p className="text-ivory/80 mb-6 font-light">{collection.description}</p>
                <div className="flex items-center text-sm font-medium tracking-widest uppercase uppercase">
                  Explore Collection <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
