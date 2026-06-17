import React, { useState, useEffect } from 'react';
import { User, CartItem, Order } from '../types';
import { CreditCard, Truck, Receipt, Landmark, CheckCircle, ArrowLeft, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

interface CheckoutViewProps {
  user: User | null;
  cart: CartItem[];
  clearCart: () => void;
  couponDiscount: number;
  setCurrentTab: (tab: string) => void;
  setActiveOrder: (order: Order) => void;
}

export default function CheckoutView({
  user,
  cart,
  clearCart,
  couponDiscount,
  setCurrentTab,
  setActiveOrder
}: CheckoutViewProps) {
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState(user?.phone || '03462450941');
  const [address, setAddress] = useState(user?.address || 'North Karachi, Karachi, Pakistan');
  const [paymentMethod, setPaymentMethod] = useState<'Stripe' | 'PayPal' | 'Cash on Delivery'>('Cash on Delivery');
  
  // Credit card mockup fields
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('***');

  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState('');

  // Fallback sync with logged-in user
  useEffect(() => {
    if (user) {
      setFullName(user.fullName);
      setPhone(user.phone);
      setAddress(user.address);
    }
  }, [user]);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-lg text-center py-20 px-4 space-y-4">
        <CheckCircle className="h-12 w-12 text-[#C5A880] mx-auto animate-bounce" />
        <h3 className="font-serif text-lg font-bold text-gray-800">Your Checkout is clear</h3>
        <p className="text-xs text-stone-550">There are no dishes in your cart to submit. Please load dishes from the menu catalog first.</p>
        <button
          onClick={() => setCurrentTab('menu')}
          className="rounded-full bg-[#1F1A13] px-6 py-2.5 text-xs font-bold text-[#C5A880] uppercase tracking-wider transition"
        >
          Browse Our Menu
        </button>
      </div>
    );
  }

  // Calculators
  const itemsSubTotal = cart.reduce((accum, item) => accum + item.menuItem.price * item.quantity, 0);
  const discountAmount = Number((itemsSubTotal * (couponDiscount / 100)).toFixed(2));
  const subTotalAfterDiscount = itemsSubTotal - discountAmount;
  const tax = Number((subTotalAfterDiscount * 0.13).toFixed(2)); // GST 13%
  const delivery = 4.00;
  const grandTotal = Number((subTotalAfterDiscount + tax + delivery).toFixed(2));

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address) {
      setErrorStatus('Please complete all contact and location fields.');
      return;
    }

    setLoading(true);
    setErrorStatus('');

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId: user?.id || 'guest-user',
          customerName: fullName,
          phone,
          address,
          items: cart,
          paymentMethod
        })
      });

      const result = await response.json();
      if (result.success) {
        setActiveOrder(result.order);
        clearCart();
        setCurrentTab('tracking');
      } else {
        setErrorStatus(result.error || 'Platters order failed.');
      }
    } catch (err) {
      console.error(err);
      setErrorStatus('Communication error with placement server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#FAF7F2] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Navigation back */}
        <button
          onClick={() => setCurrentTab('menu')}
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#4A4238] hover:text-[#C5A880] uppercase tracking-wider mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return To Menu</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Main Info Columns */}
          <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
            
            {/* 1. Address Block */}
            <div className="bg-white p-6 rounded-2xl border border-[#e9e3d5]/60 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 pb-3 border-b border-[#FAF7F2]">
                <Truck className="h-5 w-5 text-[#C5A880]" />
                <h3 className="font-serif text-base font-bold text-[#1F1A13]">Royal Dispatch Coordinates</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-500">Receiver Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#e9e3d5] rounded-lg p-2.5 text-xs text-stone-850 outline-none focus:border-[#C5A880]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-500">Mobile Contact Number</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#e9e3d5] rounded-lg p-2.5 text-xs text-stone-850 outline-none focus:border-[#C5A880]"
                  />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="block text-[11px] uppercase tracking-wider font-bold text-gray-500">Delivery Address</label>
                  <textarea
                    rows={3}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-[#FAF7F2] border border-[#e9e3d5] rounded-lg p-2.5 text-xs text-stone-850 outline-none focus:border-[#C5A880] resize-none"
                  />
                </div>
              </div>
            </div>

            {/* 2. Payment Method Block */}
            <div className="bg-white p-6 rounded-2xl border border-[#e9e3d5]/60 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 pb-3 border-b border-[#FAF7F2]">
                <CreditCard className="h-5 w-5 text-[#C5A880]" />
                <h3 className="font-serif text-base font-bold text-[#1F1A13]">Secure Payment Selector</h3>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Cash on Delivery')}
                  className={`flex flex-col items-center justify-center p-4 border rounded-xl transition ${
                    paymentMethod === 'Cash on Delivery' 
                      ? 'border-[#C5A880] bg-[#FAF7F2]' 
                      : 'border-[#e9e3d5] hover:bg-[#FCFAF6]'
                  }`}
                >
                  <Truck className="h-5 w-5 text-[#4A4238] mb-1.5" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-stone-800">COD</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('Stripe')}
                  className={`flex flex-col items-center justify-center p-4 border rounded-xl transition ${
                    paymentMethod === 'Stripe' 
                      ? 'border-[#C5A880] bg-[#FAF7F2]' 
                      : 'border-[#e9e3d5] hover:bg-[#FCFAF6]'
                  }`}
                >
                  <CreditCard className="h-5 w-5 text-[#4A4238] mb-1.5" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-stone-800">Stripe</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('PayPal')}
                  className={`flex flex-col items-center justify-center p-4 border rounded-xl transition ${
                    paymentMethod === 'PayPal' 
                      ? 'border-[#C5A880] bg-[#FAF7F2]' 
                      : 'border-[#e9e3d5] hover:bg-[#FCFAF6]'
                  }`}
                >
                  <Landmark className="h-5 w-5 text-[#4A4238] mb-1.5" />
                  <span className="text-[10px] uppercase font-bold tracking-wider text-stone-800">PayPal</span>
                </button>
              </div>

              {/* Conditional Card Mockup Fields */}
              {paymentMethod !== 'Cash on Delivery' && (
                <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#e9e3d5]/50 space-y-3 animate-fade-in mt-3">
                  <div className="space-y-1">
                    <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Virtual Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white border border-[#e9e3d5] rounded-lg p-2 text-xs font-mono text-stone-850"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">Expiry MM/YY</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white border border-[#e9e3d5] rounded-lg p-2 text-xs font-mono text-stone-850"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-[10px] uppercase tracking-wider font-bold text-gray-500">CVC Code</label>
                      <input
                        type="password"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="w-full bg-white border border-[#e9e3d5] rounded-lg p-2 text-xs font-mono text-stone-850"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {errorStatus && (
              <p className="text-xs text-red-500 font-semibold">{errorStatus}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-[#1F1A13] border border-[#C5A880]/30 py-3.5 text-xs font-bold tracking-widest uppercase text-[#C5A880] hover:bg-[#332A1F] transition active:scale-98"
            >
              {loading ? 'Processing Royal Order...' : `Dispatch Royal Order • $${grandTotal.toFixed(2)}`}
            </button>

          </form>

          {/* Platter Review Sidebar block */}
          <div className="lg:col-span-5">
            <div className="bg-white p-6 rounded-2xl border border-[#e9e3d5]/60 shadow-sm space-y-4">
              <div className="flex items-center space-x-2 pb-3 border-b border-[#FAF7F2]">
                <Receipt className="h-5 w-5 text-[#C5A880]" />
                <h3 className="font-serif text-base font-bold text-[#1F1A13]">Summary & Platter Review</h3>
              </div>

              {/* Items List */}
              <div className="space-y-3.5 max-h-55 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.menuItem.id} className="flex justify-between items-center text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-[#C5A880]">{item.quantity}x</span>
                      <span className="text-[#1F1A13] font-medium max-w-37.5 truncate">{item.menuItem.name}</span>
                    </div>
                    <span className="font-mono text-stone-600">${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Pricing Math */}
              <div className="border-t border-dashed border-[#FAF7F2] pt-4 text-xs space-y-2 text-stone-600">
                <div className="flex justify-between">
                  <span>Platter Total:</span>
                  <span className="font-mono">${itemsSubTotal.toFixed(2)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-green-600 font-semibold">
                    <span className="flex items-center"><Sparkles className="h-3.5 w-3.5 mr-0.5" /> Coupon Saved:</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>General Sales Tax (GST 13%):</span>
                  <span className="font-mono">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charges:</span>
                  <span className="font-mono">${delivery.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#1F1A13] font-extrabold text-sm border-t border-[#FAF7F2] pt-2.5">
                  <span>Grand Total:</span>
                  <span className="font-mono text-base">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="rounded-xl bg-[#FAF7F2] p-3 text-[10px] text-gray-500 space-y-1 my-1">
                <p className="flex items-center gap-1 font-bold text-[#1F1A13]"><ShieldCheck className="h-3.5 w-3.5 text-green-600" /> Royal Loyalty Program Active</p>
                <p>Earning <strong className="text-stone-800">+{Math.round(itemsSubTotal)} loyalty points</strong> as a customer reward upon dispatch confirmation.</p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
