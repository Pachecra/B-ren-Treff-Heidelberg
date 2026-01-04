import React from 'react';
import { Instagram, Heart } from 'lucide-react';

const posts = [
  { id: 1, img: 'https://cdn.wallpapersafari.com/77/74/RtiLNG.jpg', likes: 234 }, // Candy wall
  { id: 2, img: 'https://img.freepik.com/fotos-premium/nahaufnahme-von-bunten-suessigkeiten-im-laden_1048944-1787015.jpg', likes: 156 }, // Closeup
  { id: 3, img: 'http://heidelbergbox.de/perch/resources/blog/pa010007-w1800h1200.jpg', likes: 892 }, // Store interior
];

const InstagramFeed: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 bg-brand-cream p-8 rounded-3xl border-2 border-brand-yellow border-dashed">
          <div>
             <h2 className="text-3xl md:text-4xl font-display font-black text-brand-dark mb-2">
              Folge uns!
            </h2>
            <p className="text-brand-red font-bold text-lg">@baeren_treff_heidelberg</p>
          </div>
          
          <a 
            href="https://www.instagram.com/baeren_treff_heidelberg/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-3 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 mt-6 md:mt-0"
          >
            <Instagram size={24} />
            <span>Zu Instagram</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <div 
                key={post.id} 
                className={`relative group aspect-square overflow-hidden rounded-3xl cursor-pointer shadow-candy hover:shadow-2xl transition-all duration-300 border-4 border-white transform ${index % 2 === 0 ? 'rotate-1' : '-rotate-1'} hover:rotate-0 hover:scale-[1.03] hover:z-10`}
            >
              <img 
                src={post.img} 
                alt="Instagram post" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-brand-red/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <div className="flex items-center text-white gap-2 font-black text-xl">
                  <Heart fill="white" className="animate-pulse" />
                  <span>{post.likes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramFeed;