import React, { useState } from 'react';
import { Landmark, Compass, Award, Utensils, Eye, Flame } from 'lucide-react';

export default function GalleryView() {
  const [activeTab, setActiveTab] = useState('ALL');

  const categories = [
    { id: 'ALL', label: 'All Photos' },
    { id: 'FOOD', label: 'Culinary Craft' },
    { id: 'INTERIOR', label: 'The Palace Ambient' },
    { id: 'EVENTS', label: 'Private Banquets' },
    { id: 'KITCHEN', label: 'Hygiene Kitchens' }
  ];

  const galleryList = [
    // FOOD
    {
      url: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
      category: "FOOD",
      title: "Royal Mutton Biryani Layers"
    },
    {
      url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
      category: "FOOD",
      title: "Flame Grilled Ribeye"
    },
    {
      url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
      category: "FOOD",
      title: "Signature BBQ Platter"
    },
    {
      url: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80",
      category: "FOOD",
      title: "Gourmet Peshawari Karahi"
    },

    // INTERIOR
    {
      url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80",
      category: "INTERIOR",
      title: "Main Lounge Light Ambient"
    },
    {
      url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=600&q=80",
      category: "INTERIOR",
      title: "VIP Velvet Den"
    },
    {
      url: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80",
      category: "INTERIOR",
      title: "Gold Accent Dining Hall"
    },

    // EVENTS
    {
      url: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80",
      category: "EVENTS",
      title: "Corporate High Sittings"
    },
    {
      url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=600&q=80",
      category: "EVENTS",
      title: "Luxury Wedding Buffet Decor"
    },

    // KITCHEN
    {
      url: "https://images.unsplash.com/photo-1581009137042-c552e485697a?auto=format&fit=crop&w=600&q=80",
      category: "KITCHEN",
      title: "Stainless Cook line Prep"
    },
    {
      url: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=600&q=80",
      category: "KITCHEN",
      title: "Hand Dressing Masterpieces"
    }
  ];

  const filteredPhotos = galleryList.filter(
    (img) => activeTab === 'ALL' || img.category === activeTab
  );

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Header */}
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880] flex items-center justify-center gap-1">
            <Eye className="h-4 w-4" />
            Visual Majesty
          </span>
          <h2 className="font-serif text-3xl font-bold tracking-tight text-[#1F1A13] sm:text-4xl">
            The Palace Photo Gallery
          </h2>
          <p className="text-stone-550 text-xs sm:text-sm">
            Examine the luxurious details of our private events, gourmet plating, elegant gold ambient lounges, and hygienic sous-chef lines.
          </p>
        </div>

        {/* Gallery Filtering tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
                activeTab === cat.id
                  ? 'bg-[#1F1A13] text-[#C5A880] border border-[#C5A880]/30 shadow-md'
                  : 'bg-[#FAF7F2] text-[#4A4238] border border-[#e9e3d5]/60 hover:bg-[#F3EDE0]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry-like Grid list */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 animate-fade-in">
          {filteredPhotos.map((photo, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl overflow-hidden border border-stone-150 p-2 shadow-xs group cursor-pointer hover:shadow-lg transition flex flex-col justify-between"
            >
              <div className="relative aspect-4/3 rounded-lg overflow-hidden bg-stone-100">
                <img 
                  src={photo.url} 
                  alt={photo.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Floating category pills */}
                <span className="absolute top-2 left-2 bg-[#1F1A13]/90 text-[#C5A880] text-[8px] uppercase tracking-widest font-extrabold px-2 py-0.5 rounded border border-[#C5A880]/20">
                  {photo.category}
                </span>
              </div>

              <div className="p-3">
                <p className="font-serif text-xs font-bold text-[#1F1A13] truncate">
                  {photo.title}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
