import React, { useState } from 'react';
import { Search, Star, Heart, Flame, Soup, Award, Coffee, Cake, ShieldCheck } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuSectionProps {
  menu: MenuItem[];
  addToCart: (item: MenuItem) => void;
  toggleFavorite: (item: MenuItem) => void;
  favorites: MenuItem[];
}

export default function MenuSection({
  menu,
  addToCart,
  toggleFavorite,
  favorites
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'ALL', label: 'All Dishes', icon: Award },
    { id: 'DESI FOOD', label: 'Desi Food', icon: Award },
    { id: 'BBQ SECTION', label: 'BBQ Grilled', icon: Flame },
    { id: 'CHINESE SECTION', label: 'Chinese Wok', icon: Soup },
    { id: 'CONTINENTAL SECTION', label: 'Continental', icon: Award },
    { id: 'FAST FOOD', label: 'Fast Food', icon: ShieldCheck },
    { id: 'SEAFOOD', label: 'Seafood', icon: Award },
    { id: 'DESSERTS', label: 'Desserts', icon: Cake },
    { id: 'DRINKS', label: 'Cold Drinks', icon: Coffee },
  ];

  // Filters logic
  const filteredMenu = menu.filter((item) => {
    const matchesCategory = activeCategory === 'ALL' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const isFavorite = (item: MenuItem) => favorites.some((f) => f.id === item.id);

  return (
    <section className="bg-transparent py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/20">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-[0.2em] text-brand">Our Culinary Catalog</span>
            <h2 className="font-serif text-3xl font-extrabold tracking-tight text-[#2a2a2a] mt-1 sm:text-4xl">
              Elite Dining Menu
            </h2>
            <p className="mt-2 text-stone-500 text-xs sm:text-sm max-w-xl font-light">
              Explore our diverse array of premium gourmet options carefully constructed using original local spices and ingredients.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative max-w-md w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-brand" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/40 border border-brand/20 rounded-xl pl-9 pr-4 py-2.5 text-xs text-[#2a2a2a] focus:bg-white/70 outline-none focus:border-brand transition font-light"
            />
          </div>
        </div>

        {/* Category Filter Tabs Scrollable */}
        <div className="mt-8 overflow-x-auto scrollbar-none flex space-x-3 pb-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSearchQuery('');
                }}
                className={`flex items-center space-x-2 shrink-0 px-4 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition ${
                  isActive 
                    ? 'bg-[#2a2a2a] text-brand border border-brand/30 shadow-md' 
                    : 'bg-white/40 text-[#2a2a2a] border border-brand/15 hover:bg-white/70 backdrop-blur-xs'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Items Grid */}
        {filteredMenu.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMenu.map((item) => (
              <div 
                key={item.id} 
                className="glass-card rounded-2xl overflow-hidden p-3 flex flex-col justify-between group relative"
              >
                {/* Image Wrap */}
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <button
                    onClick={() => toggleFavorite(item)}
                    className="absolute top-2.5 right-2.5 p-2 bg-white/70 backdrop-blur-md rounded-full shadow hover:bg-white text-stone-700 hover:text-red-500 transition-colors"
                  >
                    <Heart className={`h-4 w-4 ${isFavorite(item) ? 'fill-red-550 text-red-500' : 'text-stone-700'}`} />
                  </button>
                  {item.isBestSeller && (
                    <span className="absolute bottom-2 left-2 bg-brand text-white text-[8px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                      Best Seller
                    </span>
                  )}
                  {item.isTrending && !item.isBestSeller && (
                    <span className="absolute bottom-2 left-2 bg-red-500 text-white text-[8px] uppercase font-bold tracking-widest px-2.5 py-1 rounded animate-pulse">
                      Trending
                    </span>
                  )}
                </div>

                {/* Info Text */}
                <div className="mt-4 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex justify-between items-start">
                      <h3 className="font-serif text-sm font-bold text-[#2a2a2a] leading-snug">
                        {item.name}
                      </h3>
                      <span className="font-mono text-sm font-bold text-brand">
                        ${item.price.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-stone-500 line-clamp-3 leading-relaxed font-light">
                      {item.description}
                    </p>
                  </div>

                  {/* Rating / Action */}
                  <div className="flex items-center justify-between border-t border-white/25 pt-3.5 mt-auto">
                    <div className="flex items-center text-amber-500 font-bold text-xs">
                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500 mr-1" />
                      <span>{item.rating}</span>
                    </div>
                    <button
                      onClick={() => addToCart(item)}
                      className="rounded-lg bg-[#2a2a2a] border border-brand/20 px-3.5 py-1.5 text-[10px] tracking-widest uppercase font-bold text-brand hover:bg-brand hover:text-white transition-all shadow-xs"
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-20 text-center space-y-3">
            <p className="text-stone-500 text-sm font-light">No dishes matched your exact search query or category filters.</p>
            <button
              onClick={() => {
                setActiveCategory('ALL');
                setSearchQuery('');
              }}
              className="mt-2 rounded-full border border-brand/40 bg-white/40 px-5 py-2 text-[10px] text-[#2a2a2a] font-bold tracking-wider uppercase hover:bg-white/80 transition"
            >
              Clear Filter Query
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
