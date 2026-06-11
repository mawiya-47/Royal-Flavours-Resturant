import React from 'react';
import { motion } from 'motion/react';
import { Compass, ShieldCheck, Heart, ChefHat, Sparkles, Trophy } from 'lucide-react';

interface HeroProps {
  setCurrentTab: (tab: string) => void;
}

export default function Hero({ setCurrentTab }: HeroProps) {
  return (
    <section className="relative pt-12 pb-24 overflow-hidden bg-transparent">
      
      {/* Decorative radial blur gradients for Frosted look */}
      <div className="absolute top-1/4 left-0 -ml-24 h-96 w-96 rounded-full bg-brand/15 blur-[120px]" />
      <div className="absolute bottom-10 right-0 -mr-24 h-96 w-96 rounded-full bg-brand/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          {/* Tagline / Introduction Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center space-x-2 rounded-full bg-brand/10 border border-brand/30 px-4 py-1.5 text-[10px] font-bold tracking-[0.15em] uppercase text-brand">
              <Sparkles className="h-3 w-3" />
              <span>Est. 2026 — Fine Dining Experience</span>
            </div>

            <h1 className="font-serif text-4xl font-extrabold tracking-tight text-[#2a2a2a] sm:text-5xl lg:text-6xl leading-[1.1]">
              Taste the <span className="italic font-light text-stone-550">Art</span> of <br />
              <span className="text-brand relative">
                Fine Cuisine
                <svg className="absolute left-0 -bottom-2 h-2.5 w-full text-brand/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0,5 Q50,0 100,5" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="max-w-xl mx-auto lg:mx-0 text-stone-600 text-sm sm:text-base leading-relaxed font-light">
              Step into Royal Flavors Restaurant. Nestled in North Karachi, we masterfully blend rich culinary cultures. Indulge in aromatic wood-charred Desi BBQ, traditional heavy mutton Biryani, flame-broiled Wagyu steaks, and decadent Cheesecakes. Perfected for the true epicurean.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => setCurrentTab('menu')}
                className="w-full sm:w-auto rounded-lg bg-[#2a2a2a] border border-white/10 px-8 py-3.5 text-xs font-bold tracking-widest uppercase text-brand shadow-xl hover:bg-brand hover:text-white transition-all hover:-translate-y-0.5"
              >
                Explore Menu
              </button>
              
              <button
                onClick={() => setCurrentTab('reservation')}
                className="w-full sm:w-auto rounded-lg bg-white/40 border border-white/30 px-8 py-3.5 text-xs font-bold tracking-widest uppercase text-[#2a2a2a] shadow-md hover:bg-white/70 hover:border-brand/30 transition-all hover:-translate-y-0.5"
              >
                Book A Table
              </button>
            </div>

            {/* Quick Badges / Why Choose Us hooks */}
            <div className="grid grid-cols-3 gap-4 pt-8 max-w-md mx-auto lg:mx-0 border-t border-white/20">
              <div className="text-center lg:text-left">
                <span className="block font-serif text-2xl font-bold text-[#2a2a2a]">15+</span>
                <span className="text-[9px] uppercase font-bold tracking-wider text-stone-400">Signature Chefs</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block font-serif text-2xl font-bold text-[#2a2a2a]">24/7</span>
                <span className="text-[9px] uppercase font-bold tracking-wider text-stone-400">Order Dispatch</span>
              </div>
              <div className="text-center lg:text-left">
                <span className="block font-serif text-2xl font-bold text-[#2a2a2a]">100%</span>
                <span className="text-[9px] uppercase font-bold tracking-wider text-stone-400">Halal Grade</span>
              </div>
            </div>

          </div>

          {/* Premium Image Cluster */}
          <div className="lg:col-span-6 relative">
            
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[105%] w-[105%] border border-dashed border-brand/20 rounded-full animate-spin [animation-duration:90s] pointer-events-none" />

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="rounded-2xl overflow-hidden shadow-lg border border-white/40 aspect-square relative group"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80" 
                    alt="Royal Mutton Biryani" 
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                    <span className="font-serif text-white text-xs font-semibold">Our Mutton Biryani Masterpiece</span>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="rounded-2xl overflow-hidden shadow-lg border border-white/40 relative group"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80" 
                    alt="Premium Beef Steak" 
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                    <span className="font-serif text-white text-xs font-semibold">Sizzling Ribeye Steak</span>
                  </div>
                </motion.div>
              </div>

              <div className="space-y-4 pt-8">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="rounded-2xl overflow-hidden shadow-lg border border-white/40 relative group"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80" 
                    alt="BBQ Platter" 
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                    <span className="font-serif text-white text-xs font-semibold">Tandoori Coal Platter</span>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="rounded-2xl overflow-hidden shadow-lg border border-white/40 aspect-square relative group"
                >
                  <img 
                    src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80" 
                    alt="Golden Kunafa" 
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                    <span className="font-serif text-white text-xs font-semibold">Turkish cheese kunafa</span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Floating Luxury Badges with Glassmorphism */}
            <div className="absolute -top-4 -right-4 h-16 w-16 md:h-18 md:w-18 bg-white/70 backdrop-blur-md rounded-full flex flex-col items-center justify-center border border-brand/40 shadow-xl animate-bounce">
              <Trophy className="h-5 w-5 text-brand" />
              <span className="text-[7px] md:text-[8px] uppercase tracking-wider font-extrabold text-brand">No.1 Quality</span>
            </div>

            <div className="absolute bottom-4 -left-6 bg-white/75 backdrop-blur-md p-3 rounded-xl border border-white/30 shadow-lg flex items-center space-x-2.5 max-w-52.5 animate-pulse">
              <div className="h-8 w-8 rounded bg-brand/10 flex items-center justify-center text-brand">
                <ChefHat className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-[9px] text-brand uppercase tracking-wider font-bold">Chef Signature</p>
                <p className="text-xs font-serif font-bold text-gray-800">Gourmet Selection</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
