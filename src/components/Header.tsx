import React, { useState } from 'react';
import { ShoppingBag, User as UserIcon, LogOut, Menu, X, Landmark, Compass, Award, Star, Phone, Shield } from 'lucide-react';
import { User, CartItem } from '../types';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  user: User | null;
  logout: () => void;
  cart: CartItem[];
  setCartOpen: (open: boolean) => void;
  favoritesCount: number;
}

export default function Header({
  currentTab,
  setCurrentTab,
  user,
  logout,
  cart,
  setCartOpen,
  favoritesCount
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const totalCartItems = cart.reduce((accum, item) => accum + item.quantity, 0);

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'menu', label: 'Menu', icon: Award },
    { id: 'reservation', label: 'Table Booking', icon: Landmark },
    { id: 'about', label: 'Our Story', icon: Compass },
    { id: 'gallery', label: 'Gallery', icon: Compass },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'contact', label: 'Contact', icon: Phone },
  ];

  const handleNavClick = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/40 backdrop-blur-md shadow-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo / Restaurant Branding */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex cursor-pointer items-center"
        >
          <div className="flex h-9 w-9 border-2 border-brand items-center justify-center rotate-45 mr-3.5 transition-transform hover:scale-110 shadow-xs bg-white/30">
            <span className="font-serif text-lg font-bold -rotate-45 text-brand">R</span>
          </div>
          <div>
            <h1 className="font-serif text-base font-black tracking-wider text-[#2a2a2a] uppercase leading-tight">
              Royal Flavors
            </h1>
            <span className="block text-[9px] font-bold tracking-[0.22em] text-brand uppercase">
              Karachi Pakistan
            </span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-1 py-2 text-xs font-bold tracking-wider uppercase transition-colors duration-200 hover:text-brand ${
                  isActive ? 'text-brand' : 'text-[#2a2a2a]/80'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full bg-brand animate-fade-in" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Header Interactions */}
        <div className="flex items-center space-x-4">
          
          {/* Favorites Indicator (if any exist) */}
          {favoritesCount > 0 && (
            <button
              onClick={() => handleNavClick('menu')}
              className="relative p-2 text-[#2a2a2a]/80 hover:text-red-500 transition-colors"
              title="View favorites"
            >
              <Star className="h-5 w-5 fill-red-500 text-red-500" />
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white shadow-sm">
                {favoritesCount}
              </span>
            </button>
          )}

          {/* Shopping Bag Icon */}
          <button
            onClick={() => setCartOpen(true)}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full bg-white/40 border border-white/30 text-[#2a2a2a] shadow-xs transition-all hover:bg-white/70 hover:border-brand/40 backdrop-blur-xs"
          >
            <ShoppingBag className="h-4.5 w-4.5 text-[#2a2a2a]/80 group-hover:text-brand transition-colors" />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white shadow-md">
                {totalCartItems}
              </span>
            )}
          </button>

          {/* User Account / Admin Panel Dropdown */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2 rounded-full border border-brand/30 bg-white/40 backdrop-blur-xs px-3 py-1.5 text-xs font-bold text-[#2a2a2a] transition hover:bg-white/70"
              >
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
                  {user.fullName.charAt(0).toUpperCase()}
                </div>
                <span className="hidden lg:inline max-w-25 truncate">{user.fullName}</span>
                {user.role === 'admin' && (
                  <span className="rounded bg-[#2a2a2a] px-1.5 py-0.5 text-[8px] font-bold text-brand uppercase">
                    Admin
                  </span>
                )}
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 origin-top-right rounded-xl border border-white/40 bg-white/70 backdrop-blur-md p-2 shadow-2xl ring-1 ring-black/5 animate-scale-up z-50">
                  <div className="px-3 py-2 border-b border-black/5">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Signed in as</p>
                    <p className="font-serif font-bold text-sm text-[#2a2a2a] truncate">{user.fullName}</p>
                    <p className="text-xs text-gray-500 truncate">{user.email}</p>
                    <div className="mt-2.5 flex items-center justify-between rounded-lg bg-brand/10 px-2.5 py-1 text-xs text-brand font-bold border border-brand/20">
                      <span>Stars Balance:</span>
                      <span className="font-mono">{user.loyaltyPoints} ★</span>
                    </div>
                  </div>

                  {user.role === 'admin' && (
                    <button
                      onClick={() => {
                        handleNavClick('admin');
                        setUserDropdownOpen(false);
                      }}
                      className="mt-1 flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-bold text-[#2a2a2a] hover:bg-white/60"
                    >
                      <Shield className="h-4 w-4 text-brand" />
                      <span>Admin Control Panel</span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      handleNavClick('dashboard');
                      setUserDropdownOpen(false);
                    }}
                    className="flex w-full items-center space-x-2 rounded-lg px-3 py-2 text-left text-xs font-bold text-[#2a2a2a]/80 hover:bg-white/60"
                  >
                    <UserIcon className="h-4 w-4 text-brand" />
                    <span>My Loyalty Dashboard</span>
                  </button>

                  <button
                    onClick={() => {
                      logout();
                      setUserDropdownOpen(false);
                    }}
                    className="mt-1 flex w-full items-center space-x-2 rounded-lg px-3 py-2.5 text-left text-xs font-bold text-red-600 hover:bg-red-50/60"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => handleNavClick('login')}
              className="flex items-center space-x-1.5 rounded-full bg-[#2a2a2a] border border-brand/25 px-5 py-2 text-xs font-bold tracking-widest uppercase text-brand hover:bg-brand hover:text-white transition shadow-md"
            >
              <UserIcon className="h-3.5 w-3.5" />
              <span>Login</span>
            </button>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg text-[#2a2a2a] hover:bg-white/40"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Sidebar Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-[#e9e3d5] py-4 px-6 space-y-3 shadow-md animate-fade-in">
          {navigationItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`flex w-full items-center space-x-3 py-2 text-sm font-medium tracking-wide uppercase border-b border-[#FAF7F2] pb-1.5 last:border-0 ${
                  isActive ? 'text-[#C5A880]' : 'text-[#4A4238]'
                }`}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
