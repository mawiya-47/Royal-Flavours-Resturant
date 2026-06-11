import React, { useState } from 'react';
import { Sparkles, Star, Award, Shuffle, Flame, Heart, ChevronRight, HelpCircle, Utensils, MessageSquareText } from 'lucide-react';
import { MenuItem } from '../types';

interface FeaturedProps {
  menu: MenuItem[];
  addToCart: (item: MenuItem) => void;
  toggleFavorite: (item: MenuItem) => void;
  favorites: MenuItem[];
  setCurrentTab: (tab: string) => void;
}

export default function Featured({
  menu,
  addToCart,
  toggleFavorite,
  favorites,
  setCurrentTab
}: FeaturedProps) {
  // AI Recommendation Engine state
  const [mood, setMood] = useState('Satisfyingly Spicy & Rich');
  const [dietary, setDietary] = useState('No Restrictions');
  const [favoritesInput, setFavoritesInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState<any[]>([]);

  const chefSpecials = menu.filter((item) => item.isChefSpecial).slice(0, 3);
  const bestSellers = menu.filter((item) => item.isBestSeller).slice(0, 3);

  const getAiRecommendations = async () => {
    setAiLoading(true);
    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userMood: mood,
          previousFavorites: favoritesInput,
          dietPreference: dietary
        })
      });
      const data = await response.json();
      setAiRecommendations(data);
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const isFavorite = (item: MenuItem) => favorites.some((f) => f.id === item.id);

  return (
    <div className="py-16 space-y-24 bg-transparent">
      
      {/* 1. Chef's Specials and Best Sellers */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-bold tracking-[0.2em] text-brand flex items-center justify-center gap-1.5">
            <Flame className="h-4 w-4 animate-pulse text-brand" />
            Gastronomy Highlights
          </span>
          <h2 className="font-serif text-3xl font-extrabold text-[#2a2a2a] sm:text-4xl">
            Chef's Royal Selection
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm font-light">
            Handpicked signature masterpieces, prepared using traditional low-flame slow cooking, coal-fired spits, and luxury local spices.
          </p>
        </div>

        {/* Specials Grid using glass cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {chefSpecials.map((item) => (
            <div 
              key={item.id} 
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group relative"
            >
              <div className="relative aspect-4/3 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <button
                  onClick={() => toggleFavorite(item)}
                  className="absolute top-3 right-3 p-2 bg-white/70 backdrop-blur-md rounded-full shadow-xs hover:bg-white text-[#2a2a2a] hover:text-red-500 transition-colors"
                >
                  <Heart className={`h-4.5 w-4.5 ${isFavorite(item) ? 'fill-red-550 text-red-500' : 'text-stone-600'}`} />
                </button>
                <span className="absolute bottom-3 left-3 bg-[#2a2a2a]/90 backdrop-blur-xs text-brand border border-brand/20 text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded">
                  Chef's Signature
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif text-base font-bold text-[#2a2a2a] leading-snug">
                      {item.name}
                    </h3>
                    <span className="font-mono text-base font-bold text-brand">
                      ${item.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-stone-500 line-clamp-2 font-light">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/20 pt-4 mt-auto">
                  <div className="flex items-center text-amber-500 font-bold text-xs">
                    <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500 mr-1" />
                    <span>{item.rating}</span>
                  </div>
                  <button
                    onClick={() => addToCart(item)}
                    className="rounded-lg bg-[#2a2a2a] px-4 py-2 text-[10px] tracking-widest uppercase font-bold text-brand hover:bg-brand hover:text-white transition"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 2. ADVANCED INTERACTIVE AI FOOD RECOMMENDATION SECTION */}
      <div className="glass-panel-dark py-16 relative overflow-hidden border-t border-b border-brand/15 text-white my-12 rounded-3xl mx-4 sm:mx-6 lg:mx-8">
        <div className="absolute top-0 right-1/4 h-80 w-80 rounded-full bg-brand/10 blur-[100px]" />
        <div className="absolute bottom-0 left-10 h-80 w-80 rounded-full bg-yellow-600/5 blur-[100px]" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-5">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 animate-spin [animation-duration:10s]" />
                Gemini-Powered Engine
              </span>
              <h2 className="font-serif text-3xl font-bold tracking-tight text-white leading-tight">
                AI Maitre D' & Recommendation
              </h2>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
                Tell our AI model what you are currently craving, your mood, spices choice, or diet preferences, and it will recommend the best culinary pairings on our menu with personalized gourmet reasons!
              </p>

              <div className="space-y-4 pt-3">
                {/* Form Inputs with glass selection styling */}
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-brand">Your Current Mood & Cravings</label>
                  <select 
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full bg-[#1F1A13]/80 border border-white/10 text-stone-200 rounded-lg p-2.5 text-xs outline-none focus:border-brand backdrop-blur-xs"
                  >
                    <option value="Satisfyingly Spicy & Rich (Biryani, Karahi)">Desi Desires: Spicy, Rich & Aromatically Baked</option>
                    <option value="Woodfired Charcoal Grill Smokiness (BBQ)">Smokey Charcoal: Grilled Tikka & Creamy Botis</option>
                    <option value="Wok Stir Fry & Zingy (Chinese)">Zingy Chinese: Manchurian Noodles & Fried Rice</option>
                    <option value="Luxury Ribeye Steak & Pasta (Continental)">Gourmet Continental: Charcoal Steaks & Alfredo Fettuccine</option>
                    <option value="Decadent, Cheese Rich Burger (Fast Food)">Cozy Fast Food: Wagyu Burgers & Sourdough Pizzas</option>
                    <option value="Sweet, Melted Cheese, Pistachio (Dessert)">Royal Desserts: Cheesecake & Warm Cheese Kunafa</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-brand">Dietary Profile / Preferences</label>
                  <select 
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="w-full bg-[#1F1A13]/80 border border-white/10 text-stone-200 rounded-lg p-2.5 text-xs outline-none focus:border-brand backdrop-blur-xs"
                  >
                    <option value="No Restrictions">Standard Royal (Organic Halal Foods)</option>
                    <option value="Low Calorie, Extra Protein">Health First: High Protein & Sautéed asparagus</option>
                    <option value="Extremely Mild Spices">Extremely Mild Spices</option>
                    <option value="Gluten Free Options preferred">Gluten-Free preferences</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase tracking-wider font-bold text-brand">Previous Favorite Dishes (Optional)</label>
                  <input
                    type="text"
                    value={favoritesInput}
                    placeholder="e.g. Garlic butter prawns, Malai Boti"
                    onChange={(e) => setFavoritesInput(e.target.value)}
                    className="w-full bg-[#1F1A13]/80 border border-white/10 text-stone-200 rounded-lg p-2.5 text-xs outline-none focus:border-brand backdrop-blur-xs placeholder-stone-600"
                  />
                </div>

                <button
                  type="button"
                  onClick={getAiRecommendations}
                  disabled={aiLoading}
                  className="w-full flex items-center justify-center space-x-2 rounded-lg bg-brand p-3 text-xs tracking-widest uppercase font-bold text-white hover:bg-brand-hover active:scale-95 transition-all shadow-md mt-6"
                >
                  <Shuffle className={`h-4 w-4 ${aiLoading ? 'animate-spin' : ''}`} />
                  <span>{aiLoading ? 'Crafting Pairing...' : 'Generate AI Recommendations'}</span>
                </button>
              </div>

            </div>

            <div className="lg:col-span-7 flex flex-col justify-center min-h-75 bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-2xl relative">
              
              {aiRecommendations.length > 0 ? (
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-2 border-b border-white/10">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand">Matching Royal Plates</span>
                    <span className="text-[10px] text-stone-400 font-mono">Model: Gemini Flash</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {aiRecommendations.map((rec: any, idx: number) => (
                      <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-between space-y-3 hover:bg-white/10 transition duration-300">
                        <div className="flex items-center space-x-3">
                          <img 
                            src={rec.item?.image} 
                            alt={rec.item?.name} 
                            className="h-10 w-10 object-cover rounded-md"
                          />
                          <div>
                            <p className="font-serif text-sm font-bold text-white">{rec.item?.name}</p>
                            <p className="text-[9px] text-stone-400 font-medium uppercase tracking-wider">{rec.item?.category}</p>
                          </div>
                        </div>
                        
                        <p className="text-[11px] text-stone-300 leading-relaxed italic border-l-2 border-brand pl-2">
                          "{rec.personalizedReason}"
                        </p>

                        <div className="flex items-center justify-between pt-1 border-t border-white/10">
                          <span className="font-mono text-xs text-stone-200 font-bold">${rec.item?.price?.toFixed(2)}</span>
                          <button
                            onClick={() => addToCart(rec.item)}
                            className="bg-white/10 hover:bg-brand text-white rounded px-2.5 py-1 text-[9px] font-bold tracking-widest uppercase transition-all"
                          >
                            Order Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center space-y-4 py-8">
                  <div className="h-12 w-12 rounded-full border border-dashed border-brand flex items-center justify-center">
                    <Utensils className="h-6 w-6 text-brand animate-pulse" />
                  </div>
                  <div>
                    <h4 className="font-serif text-base text-brand font-bold">Ready for pairing</h4>
                    <p className="max-w-md text-stone-300 text-xs leading-relaxed mt-1 font-light">
                      Choose your mood or filter choices and tap the recommendation key. Our AI model will perform a professional pairing on available menu stocks!
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
