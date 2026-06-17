import React, { useState } from 'react';
import { Mail, Phone, MapPin, Award, ArrowRight, Instagram, Facebook, Clock, Sparkles } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export default function Footer({ setCurrentTab }: FooterProps) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="relative bg-[#1a1a1a]/95 backdrop-blur-md text-stone-300 font-sans border-t border-white/10 overflow-hidden">
      
      {/* Decorative gold background accents */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 h-96 w-96 rounded-full bg-brand/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-24 -mb-24 h-96 w-96 rounded-full bg-brand/5 blur-3xl" />

      {/* Main Footer Blocks */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 sm:grid-cols-2">
          
          {/* Brand Intro Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-brand to-[#bf9b56] text-white font-serif font-bold p-1 border border-white/10">
                R
              </div>
              <span className="font-serif text-lg font-bold tracking-wider text-white uppercase">
                Royal Flavors
              </span>
            </div>
            
            <p className="text-stone-400 text-xs leading-relaxed font-light">
              Serving the absolute crown jewel of Desi, Continental, BBQ and Chinese fine dining in North Karachi since 2026. A royal culinary journey awaits.
            </p>

            <div className="flex space-x-4 pt-2">
              <a href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-stone-900 border border-stone-800 text-brand hover:bg-brand hover:text-[#1a1a1a] transition duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="h-8 w-8 flex items-center justify-center rounded-full bg-stone-900 border border-stone-800 text-brand hover:bg-brand hover:text-[#1a1a1a] transition duration-300">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Nav links Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-white border-b border-white/5 pb-2">
              Explore Royal Flavors
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentTab('menu')} className="hover:text-brand transition">
                  Royal Signature Menu
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('reservation')} className="hover:text-brand transition">
                  Book A Royal Table
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('about')} className="hover:text-brand transition">
                  Our Culinary Heritage
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('gallery')} className="hover:text-brand transition">
                  Gallery Showcase
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('reviews')} className="hover:text-brand transition">
                  User Testimonials
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-white border-b border-white/5 pb-2">
              Visit The Palace
            </h3>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4 w-4 text-brand shrink-0 mt-0.5" />
                <span>Sector 11-A, Near Power House, North Karachi, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-brand shrink-0" />
                <a href="tel:03462450941" className="hover:text-white transition">03462450941</a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4 w-4 text-brand shrink-0" />
                <a href="mailto:arshmanhussain24@gmail.com" className="hover:text-white transition">arshmanhussain24@gmail.com</a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Clock className="h-4 w-4 text-brand shrink-0" />
                <span>Open Daily: 12:00 PM - 02:00 AM</span>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription Column */}
          <div className="space-y-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-white border-b border-white/5 pb-2">
              Royal Newsletters
            </h3>
            <p className="text-stone-400 text-xs">
              Subscribe to unlock priority reservations, private chef's tastings, and discount keys.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full rounded-lg bg-stone-900 border border-stone-850 px-3 py-2 text-xs text-white placeholder-stone-400 focus:outline-none focus:border-brand"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 h-6 w-6 rounded bg-brand text-white flex items-center justify-center hover:bg-[#bf9b56] transition"
                >
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
              {subscribed && (
                <p className="text-[11px] font-medium text-amber-400 flex items-center gap-1">
                  <Sparkles className="h-3 w-3 animate-spin" /> Joined the Club! Check your inbox soon.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Master Copyright Grid */}
        <div className="mt-12 pt-8 border-t border-white/5 text-center text-xs text-stone-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            Copyright © 2026 <span className="text-stone-400 font-bold">Royal Flavors Restaurant</span>. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-1.5 font-light">
            <span>Made with ❤️ by</span>
            <a 
              href="mailto:arshmanhussain24@gmail.com" 
              className="font-bold text-brand hover:underline"
            >
              Arshman Aijaz
            </a>
          </div>
          <p className="text-[10px] text-stone-500 tracking-wider font-mono">
            Sector 11-A Power House Karachi • 03462450941 •
          </p>
        </div>

      </div>
    </footer>
  );
}
