import React, { useState, useEffect } from 'react';
import { User, Order, Reservation } from '../types';
import { Award, Compass, Heart, Share2, Landmark, Clock, Gift, ShieldCheck } from 'lucide-react';

interface LoyaltyDashboardProps {
  user: User | null;
  setCurrentTab: (tab: string) => void;
}

export default function CustomerDashboard({ user, setCurrentTab }: LoyaltyDashboardProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);

  const fetchUserStatistics = async () => {
    if (!user) return;
    try {
      const respOrders = await fetch('/api/orders');
      const dataOrders = await respOrders.json();
      // Filter orders associated with this customer
      const filteredOrders = dataOrders.filter((o: Order) => o.customerId === user.id);
      setOrders(filteredOrders);

      const respReservations = await fetch('/api/reservations');
      const dataReservations = await respReservations.json();
      const filteredReservations = dataReservations.filter((r: Reservation) => r.email === user.email);
      setReservations(filteredReservations);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUserStatistics();
  }, [user]);

  if (!user) {
    return (
      <div className="mx-auto max-w-lg text-center py-20 px-4 space-y-4 bg-transparent animate-fade-in animate-duration-500">
        <Award className="h-12 w-12 text-brand mx-auto animate-bounce" />
        <h3 className="font-serif text-xl font-bold text-[#2a2a2a]">Identify Yourself for Loyalty Keys</h3>
        <p className="text-xs text-stone-500 font-light">Sign in to check your accumulated loyalty star points balance and track reservation tables.</p>
        <button
          onClick={() => setCurrentTab('login')}
          className="rounded-lg bg-[#2a2a2a] border border-white/10 px-8 py-3 text-xs font-bold tracking-widest text-brand uppercase hover:bg-brand hover:text-white transition-all shadow-md"
        >
          Sign In Now
        </button>
      </div>
    );
  }

  return (
    <section className="bg-transparent py-12 min-h-screen">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12 animate-fade-in">
        
        {/* Welcome header info with dark glass layout */}
        <div className="bg-[#2a2a2a]/95 text-white p-6 rounded-3xl border border-white/10 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 h-48 w-48 rounded-full bg-brand/10 blur-xl" />
          
          <div className="flex items-center space-x-3.5 relative z-10">
            <div className="h-12 w-12 rounded-xl bg-brand text-white flex items-center justify-center font-serif text-lg font-bold shadow-md">
              {user.fullName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Welcome, {user.fullName}</h2>
              <span className="text-[10px] text-stone-400 font-mono">Diner Code: {user.id}</span>
            </div>
          </div>

          <div className="bg-white/5 px-4 py-2 border border-white/10 rounded-xl text-center relative z-10">
            <span className="text-[10px] text-stone-400 uppercase tracking-widest font-bold block">Gold Points Balance</span>
            <span className="text-xl font-mono font-extrabold text-brand">{user.loyaltyPoints} ★ Stars</span>
          </div>
        </div>        {/* Dashboard Panels Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main contents Column */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* 1. Track reservation tables */}
            <div className="glass-card p-6 rounded-2xl shadow-xs space-y-4">
              <h3 className="font-serif text-sm font-bold text-[#2a2a2a] pb-2 border-b border-white/20 uppercase tracking-wider flex items-center gap-1.5">
                <Landmark className="h-4.5 w-4.5 text-brand" />
                Your Booking Placements
              </h3>

              {reservations.length > 0 ? (
                <div className="space-y-3 max-h-55 overflow-y-auto">
                  {reservations.map((res) => (
                    <div key={res.id} className="border border-stone-200/60 p-3.5 rounded-xl flex justify-between items-center bg-white/45 backdrop-blur-xs">
                      <div>
                        <p className="font-bold text-xs text-[#2a2a2a]">{res.date} on {res.time}</p>
                        <p className="text-[10px] text-stone-500 font-mono mt-0.5">Guests: {res.guests} • Key: {res.id}</p>
                      </div>
                      <span className={`text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full ${
                        res.status === 'Cancelled'
                          ? 'bg-red-500/10 text-red-700'
                          : 'bg-amber-500/10 text-amber-800'
                      }`}>
                        {res.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-500 font-light">You currently have no historical bookings scheduled with us. Click Table Booking to select slot paths.</p>
              )}
            </div>

            {/* 2. Historic orders list */}
            <div className="glass-card p-6 rounded-2xl shadow-xs space-y-4">
              <h3 className="font-serif text-sm font-bold text-[#2a2a2a] pb-2 border-b border-white/20 uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="h-4.5 w-4.5 text-brand" />
                Historic Orders Receipts
              </h3>

              {orders.length > 0 ? (
                <div className="space-y-3 max-h-75 overflow-y-auto pr-1">
                  {orders.map((ord) => (
                    <div key={ord.id} className="border border-stone-200/65 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white/35">
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <span className="font-mono text-xs font-bold uppercase text-stone-800">{ord.id}</span>
                          <span className="text-stone-300">•</span>
                          <span className="text-[10px] text-brand font-bold">{ord.paymentMethod}</span>
                        </div>
                        <p className="text-[10px] text-stone-500 mt-1">Paid Amount: <strong className="text-stone-700">${ord.totalPrice.toFixed(2)}</strong></p>
                      </div>
                      
                      <div className="text-right flex items-center space-x-2">
                        <span className="text-[10px] font-bold uppercase px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-800">
                          {ord.orderStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-stone-500 font-light">No historic dinner deliveries logged under this user credentials.</p>
              )}
            </div>

          </div>

          {/* Sidebar referral and rewards Column */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Referral system mockup card */}
            <div className="glass-card p-5 rounded-2xl shadow-xs space-y-4">
              <h4 className="font-serif text-xs font-bold text-[#2a2a2a] uppercase tracking-wider pb-2 border-b border-white/20 flex items-center gap-1.5">
                <Share2 className="h-4.5 w-4.5 text-brand" />
                Referral Gold Coins
              </h4>

              <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                Invite friends to order! When they order their first Desi tikka plate, they get <strong className="text-brand">15% off</strong>, and you earn <strong className="text-stone-800">+100 Gold Points</strong> balance.
              </p>

              <div className="bg-brand/10 border border-brand/20 p-2.5 rounded-lg text-xs font-mono select-all flex justify-between items-center hover:bg-brand/20 transition-all cursor-pointer">
                <span className="text-stone-700 font-bold">ROYAL-{user.id.substring(3).toUpperCase()}</span>
                <span className="text-[9px] uppercase font-bold text-brand">Copy</span>
              </div>
            </div>

            {/* Loyalty levels card */}
            <div className="glass-card border border-brand/15 p-5 rounded-2xl shadow-xs space-y-3">
              <h4 className="font-serif text-xs font-bold text-[#2a2a2a] uppercase tracking-wider flex items-center gap-1.5">
                <Gift className="h-4 w-4 text-brand" />
                Unlock Royal Rewards
              </h4>
              <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                As your Gold Stars increase, gain access to prestigious dining grades.
              </p>

              <div className="space-y-2 pt-2 text-[10px]">
                <div className="flex justify-between border-b border-black/5 pb-1 font-bold">
                  <span className="text-stone-500">Tier 1: Bronze diner (0-100 pts)</span>
                  <span className="text-emerald-600">Active</span>
                </div>
                <div className="flex justify-between border-b border-black/5 pb-1">
                  <span className="text-stone-400">Tier 2: Silver tasting (100-500 pts)</span>
                  <span className="font-bold text-gray-400">Locked</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-400">Tier 3: Gold VIP Palace (500+ pts)</span>
                  <span className="font-bold text-gray-400">Locked</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
