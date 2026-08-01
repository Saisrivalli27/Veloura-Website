
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const collections = [
  {
    id: 1,
    title: 'The Everyday Edit',
    slug: 'everyday-edit',
    image: 'https://images.unsplash.com/photo-1550614000-4b95d466f914?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Office Icons',
    slug: 'office-icons',
    image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Evening Muse',
    slug: 'evening-muse',
    image: 'https://images.unsplash.com/photo-1566207455823-74e144cb1a3a?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 4,
    title: 'Weekend Escape',
    slug: 'weekend-escape',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop'
  }
];

export default function ExploreCollectionsSection() {
  return (
    <section className="py-24 bg-ivory">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-muted-taupe mb-4">Curated For You</span>
          <h2 className="text-3xl md:text-4xl font-serif text-ink-black">Explore the Veloura Edit</h2>
        </div>

        <div className="flex overflow-x-auto pb-8 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 snap-x snap-mandatory hide-scrollbar">
          {collections.map((collection) => (
            <Link 
              key={collection.id} 
              to={`/collections/${collection.slug}`}
              className="group relative flex-none w-[80vw] md:w-auto h-[450px] overflow-hidden snap-center block"
            >
              <div className="absolute inset-0 bg-muted-taupe/20">
                <img 
                  src={collection.image} 
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              
              {/* Gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-ink-black/60 via-ink-black/0 to-ink-black/0" />
              
              <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
                <h3 className="font-serif text-2xl text-ivory tracking-wide">{collection.title}</h3>
                <div className="w-10 h-10 rounded-full bg-ivory/20 backdrop-blur-md flex items-center justify-center text-ivory group-hover:bg-ivory group-hover:text-ink-black transition-all duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowRight size={20} strokeWidth={1.5} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
