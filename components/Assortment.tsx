import React from 'react';
import { Product } from '../types';
import { Star, ShoppingBag } from 'lucide-react';

const products: Product[] = [
  {
    id: '1',
    name: 'Extra Saure Mischung',
    description: 'Achtung sauer! Unsere bunte Mischung, die Gesichtszüge zum Tanzen bringt.',
    image: 'https://www.tz.de/assets/images/33/875/33875527-vielfaeltige-mischung-aus-suessigkeiten-in-bunten-farben-und-schoko-QJBG.jpg',
    badge: { text: 'KINDER FAVORIT', color: 'bg-brand-blue' },
    tags: ['Bestseller', 'Vegan']
  },
  {
    id: '3',
    name: 'Schoko-Bärchen',
    description: 'Feinste Schokolade trifft auf weichen Kern. Zum Dahinschmelzen.',
    image: 'https://s1.1zoom.me/big3/73/346193-blackangel.jpg',
    tags: ['Premium', 'Schokolade']
  },
  {
    id: '4',
    name: 'Herzensbrecher',
    description: 'Süße Lebkuchen-Herzen. Das perfekte Mitbringsel von der Kirmes oder als Liebesbeweis.',
    image: 'https://images.gutefrage.net/media/fragen/bilder/lebkuchen-herz-kirmes/0_full.jpg?v=1699470772000',
    tags: ['Geschenkidee', 'Traditionell']
  }
];

const Assortment: React.FC = () => {
  return (
    <section id="sortiment" className="py-12 bg-brand-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-red font-display font-bold text-xl mb-2 block uppercase tracking-wider">Mmh, lecker!</span>
          <h2 className="text-5xl md:text-6xl font-display font-black text-brand-dark mb-6 drop-shadow-sm">
            Unsere <span className="text-brand-red decoration-brand-yellow underline decoration-wavy decoration-4 underline-offset-8">Lieblinge</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-xl font-medium">
            Über 100 Sorten warten auf dich. Von fruchtig bis schokoladig – hier findet jeder seinen Lieblingsbären!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
          {products.map((product) => (
            <div key={product.id} className="group bg-white rounded-3xl overflow-hidden shadow-candy hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-b-8 border-brand-yellow">
              
              {/* Image Container */}
              <div className="aspect-square overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 group-hover:rotate-2 transition-transform duration-500"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.badge && (
                    <span className={`${product.badge.color} text-white text-xs font-black px-4 py-2 rounded-full shadow-lg uppercase tracking-wide transform -rotate-2`}>
                      {product.badge.text}
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {product.tags?.map(tag => (
                    <span key={tag} className="text-[11px] uppercase tracking-wider font-bold text-brand-red bg-red-50 px-3 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-display font-bold text-brand-dark mb-2 group-hover:text-brand-red transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-500 font-medium text-base leading-relaxed mb-4">
                  {product.description}
                </p>
                <div className="flex justify-between items-center">
                    <div className="flex items-center text-brand-yellow">
                    <Star size={20} fill="currentColor" className="drop-shadow-sm" />
                    <Star size={20} fill="currentColor" className="drop-shadow-sm" />
                    <Star size={20} fill="currentColor" className="drop-shadow-sm" />
                    <Star size={20} fill="currentColor" className="drop-shadow-sm" />
                    <Star size={20} fill="currentColor" className="drop-shadow-sm" />
                    </div>
                    <button className="bg-brand-red text-white p-2 rounded-full hover:bg-brand-yellow hover:text-brand-red transition-colors">
                        <ShoppingBag size={20} />
                    </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="bg-brand-blue text-white hover:bg-brand-yellow hover:text-brand-dark transition-colors px-10 py-4 rounded-full font-display font-bold text-lg shadow-lg">
            Zeig mir alle Bären!
          </button>
        </div>
      </div>
    </section>
  );
};

export default Assortment;