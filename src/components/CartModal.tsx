import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Percent, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  setCurrentTab: (tab: string) => void;
  couponDiscount: number;
  setCouponDiscount: (discount: number) => void;
}

export default function CartModal({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeFromCart,
  setCurrentTab,
  couponDiscount,
  setCouponDiscount
}: CartModalProps) {
  const [couponText, setCouponText] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  if (!isOpen) return null;

  // Calculators
  const itemsSubTotal = cart.reduce((accum, item) => accum + item.menuItem.price * item.quantity, 0);
  const discountAmount = Number((itemsSubTotal * (couponDiscount / 100)).toFixed(2));
  const subTotalAfterDiscount = itemsSubTotal - discountAmount;
  const tax = Number((subTotalAfterDiscount * 0.13).toFixed(2)); // GST 13%
  const delivery = itemsSubTotal > 0 ? 4.00 : 0;
  const grandTotal = Number((subTotalAfterDiscount + tax + delivery).toFixed(2));

  const applyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    if (couponText.trim().toUpperCase() === 'ROYALGOLD') {
      setCouponDiscount(15);
      setCouponSuccess('15% Discount voucher successfully applied!');
    } else {
      setCouponError('Invalid voucher code. Try ROYALGOLD.');
    }
  };

  const handleCheckoutClick = () => {
    onClose();
    setCurrentTab('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-[#e9e3d5]">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-[#FAF7F2] flex justify-between items-center bg-[#FCFAF6]">
            <div className="flex items-center space-x-2.5">
              <ShoppingBag className="h-5 w-5 text-[#C5A880]" />
              <span className="font-serif text-lg font-bold text-[#1F1A13]">Your Royal Basket</span>
            </div>
            
            <button
              onClick={onClose}
              className="p-1 rounded-full text-stone-500 hover:bg-[#FAF7F2] transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Cart items list scrollable */}
          <div className="p-6 flex-1 overflow-y-auto space-y-4">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div 
                  key={item.menuItem.id} 
                  className="flex items-center space-x-4 pb-4 border-b border-[#FAF7F2]"
                >
                  <img 
                    src={item.menuItem.image} 
                    alt={item.menuItem.name} 
                    className="h-14 w-14 object-cover rounded-md bg-stone-100"
                  />
                  <div className="flex-1">
                    <h4 className="font-serif text-xs font-bold text-[#1F1A13] leading-tight">{item.menuItem.name}</h4>
                    <span className="text-[10px] text-amber-500 font-semibold">{item.menuItem.category}</span>
                    <p className="font-mono text-xs text-stone-800 font-bold mt-1">${item.menuItem.price.toFixed(2)}</p>
                  </div>

                  {/* Quantity Adjustment pill */}
                  <div className="flex items-center space-x-2 border border-stone-250 rounded-lg p-1 bg-white">
                    <button
                      onClick={() => updateQuantity(item.menuItem.id, -1)}
                      className="p-1 text-stone-600 hover:text-[#1F1A13] hover:bg-[#FAF7F2] rounded"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-xs font-bold text-[#1F1A13] px-1">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.menuItem.id, 1)}
                      className="p-1 text-stone-600 hover:text-[#1F1A13] hover:bg-[#FAF7F2] rounded"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.menuItem.id)}
                    className="p-1 text-stone-400 hover:text-red-500 hover:bg-neutral-50 rounded"
                    title="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center text-center h-[60%] space-y-4">
                <div className="h-14 w-14 bg-[#FCFAF6] border border-dashed border-[#C5A880] rounded-full flex items-center justify-center text-[#C5A880]">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-[#1F1A13]">Your basket is empty</h4>
                  <p className="text-xs text-stone-500 max-w-xs mt-1">
                    Your luxury platter has no dishes selected yet. Explore the restaurant menu to load items.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Checkout/Summary footer section */}
          {cart.length > 0 && (
            <div className="p-6 bg-[#FCFAF6] border-t border-[#e9e3d5]/60 space-y-4">
              
              {/* Promo Coupon Module */}
              <div className="space-y-1.5">
                <label className="block text-[10px] uppercase font-bold tracking-wider text-stone-500">Royal Promo Code</label>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Percent className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#C5A880]" />
                    <input
                      type="text"
                      placeholder="e.g. ROYALGOLD"
                      value={couponText}
                      onChange={(e) => setCouponText(e.target.value)}
                      className="w-full bg-white border border-[#e9e3d5] rounded-lg pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-[#C5A880] uppercase placeholder-stone-400 font-mono"
                    />
                  </div>
                  <button
                    onClick={applyCoupon}
                    className="bg-[#1F1A13] hover:bg-[#3d3326] text-[#C5A880] px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase transition"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-[10px] text-red-500 font-medium">{couponError}</p>}
                {couponSuccess && <p className="text-[10px] text-green-600 font-semibold">{couponSuccess}</p>}
              </div>

              {/* Price break-downs */}
              <div className="space-y-2 border-t border-b border-[#FAF7F2] py-3 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Platter Total:</span>
                  <span className="font-mono">${itemsSubTotal.toFixed(2)}</span>
                </div>
                
                {couponDiscount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span className="flex items-center"><Sparkles className="h-3 w-3 mr-1" /> Promo Discount (15%):</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-stone-600">
                  <span>General Sales Tax (GST 13%):</span>
                  <span className="font-mono">${tax.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-stone-600">
                  <span>Delivery Charges:</span>
                  <span className="font-mono">${delivery.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-stone-900 font-extrabold text-sm border-t border-dashed border-[#FAF7F2] pt-2">
                  <span>Grand Total:</span>
                  <span className="font-mono text-[#1F1A13]">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Action buttons */}
              <button
                onClick={handleCheckoutClick}
                className="w-full rounded-full bg-[#1F1A13] border border-[#C5A880]/30 py-3 text-xs font-bold tracking-widest uppercase text-[#C5A880] shadow-md hover:bg-[#3d3326] transition active:scale-98"
              >
                Proceed To Checkout
              </button>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
