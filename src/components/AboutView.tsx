import React from 'react';
import { Compass, Trophy, Heart, Award, ShieldCheck, Sparkles, ChefHat } from 'lucide-react';

export default function AboutView() {
  const team = [
    {
      name: "Chef Muhammad Mawiya",
      role: "Executive Head Chef",
      bio: "20+ years mastering Desi heavy mutton recipes and coal grilling. Champion of organic Pakistani spices.",
      image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Chef Jacques Dupoint",
      role: "Master Dessert Artisan",
      bio: "Paris-trained pastry veteran specializing in warm middle-eastern cheesecakes and chocolate lava souffle.",
      image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Maria Fatima Khan",
      role: "Sommelier of Mixology",
      bio: "Pioneering premium cold pressed passionfruit golden mocktails and cold brew coffee craft layers.",
      image: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=300&q=80"
    }
  ];

  const milestones = [
    { year: "2026", title: "Palace Founded", desc: "First opened doors in north Sector Karachi pioneering hybrid Desi Western cuisines." },
    { year: "2026", title: "King's Golden Medal", desc: "Awarded top honor for hygienic high-efficiency automated kitchens." },
    { year: "2026", title: "AI Integration First", desc: "Successfully deployed real-time conversational smart food recommendations." }
  ];

  return (
    <section className="bg-white py-16 space-y-24">
      
      {/* 1. Brand Story Narrative */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 relative aspect-4/3 rounded-2xl overflow-hidden border border-[#e9e3d5]/50 shadow-md">
            <img 
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80" 
              alt="Restaurant Interior" 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880] flex items-center gap-1">
              <Compass className="h-4 w-4 animate-spin [animation-duration:15s]" />
              Behind The Golden Gates
            </span>
            <h2 className="font-serif text-3xl font-extrabold text-[#1F1A13] sm:text-4xl">
              An Architectural Legacy <br />
              Of Premium Gastronomy
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              Founded in 2026 under the vision of Muhammad Mawiya, Royal Flavors was born out of a simple but uncompromising mandate: to build a palace where people don't just eat, but undergo a complete royal sensory experience.
            </p>
            <p className="text-stone-600 text-sm leading-relaxed">
              Every dish we cook, from our heavy mutton Biryani to the pan-seared Garlic prawns, represents hundreds of hours of perfection. We source original grains from high-altitude fields, import saffron directly, and wood fire all BBQs on localized coal pits.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#FAF7F2]">
              <div>
                <h4 className="font-semibold text-xs text-[#1F1A13] uppercase tracking-wider">Mission Statement</h4>
                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">To serve hand-crafted dishes of absolute hygienic grade, honoring legacy culinary cultures with luxury service standards.</p>
              </div>
              <div>
                <h4 className="font-semibold text-xs text-[#1F1A13] uppercase tracking-wider">Vision Directive</h4>
                <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">To cement our trademark as the premium destination of Pakistan, pioneering food robotics, AI recommendation layers, and gourmet execution.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* 2. Historic Timeline Milestones */}
      <div className="bg-[#FAF7F2] py-16 border-t border-b border-[#e9e3d5]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
            <h3 className="font-serif text-2xl font-bold text-[#1F1A13]">Honorable Milestones</h3>
            <p className="text-stone-500 text-xs">Our path to establishing world-class standards.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {milestones.map((mil, idx) => (
              <div key={idx} className="bg-white border border-[#e9e3d5]/40 rounded-xl p-6 relative shadow-xs">
                <span className="font-mono text-3xl font-extrabold text-[#C5A880]">{mil.year}</span>
                <h4 className="font-serif text-sm font-bold text-[#1F1A13] mt-2">{mil.title}</h4>
                <p className="text-stone-500 text-xs mt-1.5 leading-relaxed">{mil.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Chefs bios */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880] flex items-center justify-center gap-1">
            <ChefHat className="h-4.5 w-4.5" />
            Vanguard Artisan Group
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#1F1A13] sm:text-3xl">Meet The Royal Kitchen Masters</h3>
          <p className="text-stone-550 text-xs sm:text-sm">Driven by absolute passion, accuracy, and traditional pride.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((chef, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden border border-stone-150 p-4 shadow-sm flex flex-col items-center text-center space-y-4">
              <div className="h-28 w-28 rounded-full overflow-hidden border-2 border-[#C5A880] shadow-md">
                <img 
                  src={chef.image} 
                  alt={chef.name} 
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <h4 className="font-serif text-base font-bold text-[#1F1A13]">{chef.name}</h4>
                <span className="text-[10px] uppercase font-bold text-[#C5A880] tracking-wider">{chef.role}</span>
                <p className="text-xs text-stone-550 leading-relaxed max-w-xs mt-2 italic">
                  "{chef.bio}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
