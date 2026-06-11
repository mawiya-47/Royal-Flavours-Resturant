import React, { useState, useEffect } from 'react';
import { Order, OrderStatus } from '../types';
import { MapPin, Phone, Truck, Clock, CheckCircle2, RotateCw, Play } from 'lucide-react';

interface OrderTrackingViewProps {
  activeOrder: Order | null;
  setCurrentTab: (tab: string) => void;
}

export default function OrderTrackingView({ 
  activeOrder, 
  setCurrentTab 
}: OrderTrackingViewProps) {
  // If no order is active, fallback dummy order
  const [order, setOrder] = useState<Order | null>(activeOrder);

  const statusProgress: OrderStatus[] = [
    'Order Received',
    'Preparing Food',
    'Cooking',
    'Packed',
    'Out For Delivery',
    'Delivered'
  ];

  const [currentStatusIndex, setCurrentStatusIndex] = useState(0);

  useEffect(() => {
    if (activeOrder) {
      setOrder(activeOrder);
    } else {
      // Create a simulated order if none exists
      setOrder({
        id: "ord-sim-453",
        customerId: "simulated-id",
        customerName: "Muhammad Mawiya",
        phone: "03370338321",
        address: "North Karachi, Karachi, Pakistan",
        items: [],
        subTotal: 34.00,
        tax: 3.40,
        deliveryFee: 4.00,
        totalPrice: 41.40,
        paymentMethod: "Stripe",
        paymentStatus: "Paid",
        orderStatus: "Order Received",
        createdAt: new Date().toISOString()
      });
    }
  }, [activeOrder]);

  // Set the initial status index based on the loaded order
  useEffect(() => {
    if (order) {
      const idx = statusProgress.indexOf(order.orderStatus);
      if (idx !== -1) {
        setCurrentStatusIndex(idx);
      }
    }
  }, [order]);

  // Simulation controls to advance steps for presentation
  const advanceSimulatedDeliveryStep = () => {
    if (currentStatusIndex < statusProgress.length - 1) {
      const nextIdx = currentStatusIndex + 1;
      setCurrentStatusIndex(nextIdx);
      if (order) {
        setOrder({
          ...order,
          orderStatus: statusProgress[nextIdx]
        });
      }
    }
  };

  const resetSimulatedDeliveryStep = () => {
    setCurrentStatusIndex(0);
    if (order) {
      setOrder({
        ...order,
        orderStatus: 'Order Received'
      });
    }
  };

  if (!order) return null;

  return (
    <section className="bg-[#FAF7F2] py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-[#C5A880]">Real-Time Dispatch logs</span>
          <h2 className="font-serif text-2xl font-bold text-[#1F1A13] sm:text-3xl">Royal Platter Dispatch Tracker</h2>
          <p className="text-stone-550 text-xs text-stone-500">
            Track your freshly-made royal cuisine from the chef's wok directly to your doorstep.
          </p>
        </div>

        {/* Dispatch Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Progress Timeline Tracker Column */}
          <div className="bg-white p-6 rounded-2xl border border-[#e9e3d5]/60 shadow-sm md:col-span-2 space-y-8">
            <div className="flex justify-between items-center pb-4 border-b border-[#FAF7F2]">
              <div>
                <span className="text-[10px] text-gray-400 font-medium">Tracking Number</span>
                <p className="font-mono text-sm text-[#1F1A13] font-bold uppercase">{order.id}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-gray-400 font-medium">Expected Delivery</span>
                <p className="text-xs font-bold text-emerald-600">30 - 45 Minutes</p>
              </div>
            </div>

            {/* Step-by-Step Progress Bar visual */}
            <div className="relative py-2 pl-6 border-l-2 border-stone-150 space-y-8">
              
              {statusProgress.map((status, index) => {
                const isCompleted = index <= currentStatusIndex;
                const isActive = index === currentStatusIndex;

                return (
                  <div key={status} className="relative flex items-start space-x-4">
                    
                    {/* Circle Node indicator */}
                    <div className="absolute -left-7.75 top-1 flex h-4 w-4 items-center justify-center rounded-full border border-white bg-white">
                      <div className={`h-2.5 w-2.5 rounded-full transition-all ${
                        isActive 
                          ? 'bg-amber-500 ring-4 ring-amber-100' 
                          : isCompleted 
                            ? 'bg-[#C5A880]' 
                            : 'bg-stone-200'
                      }`} />
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <h4 className={`text-xs font-bold uppercase tracking-wider ${
                          isActive 
                            ? 'text-amber-600' 
                            : isCompleted 
                              ? 'text-[#1F1A13]' 
                              : 'text-stone-400'
                        }`}>
                          {status}
                        </h4>
                        {isCompleted && (
                          <span className="text-[9px] font-mono text-gray-400">
                            {index === 0 ? 'Just now' : index === currentStatusIndex ? 'Active' : 'Completed'}
                          </span>
                        )}
                      </div>
                      
                      <p className="text-[11px] text-stone-500 leading-relaxed mt-0.5">
                        {status === 'Order Received' && 'Order validated and dispatched into our central kitchen queue.'}
                        {status === 'Preparing Food' && 'Our kitchen sous-chefs are gathering fresh ingredients and spices.'}
                        {status === 'Cooking' && 'Under active tandoori firing / wok pan roasting by our head chef.'}
                        {status === 'Packed' && 'Carefully sealed in luxury heat-insulated gourmet foil containers.'}
                        {status === 'Out For Delivery' && 'Delivered to active courier, currently route navigating North Karachi.'}
                        {status === 'Delivered' && 'Order completed! Enjoy your Royal gastronomy platter of flavors.'}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

            {/* Simulator Tools block for presentations */}
            <div className="bg-[#FCFAF6] rounded-xl p-4 border border-[#e9e3d5]/50 flex flex-col sm:flex-row justify-between items-center gap-3">
              <div>
                <p className="text-[11px] font-bold text-[#1F1A13] uppercase">Presentation Simulator Tools</p>
                <p className="text-[10px] text-stone-500">Tap to advance steps and simulate actual dispatch logs.</p>
              </div>

              <div className="flex space-x-2 w-full sm:w-auto">
                <button
                  onClick={advanceSimulatedDeliveryStep}
                  disabled={currentStatusIndex === statusProgress.length - 1}
                  className="flex-1 sm:flex-none flex items-center justify-center space-x-1 border border-[#C5A880] text-[#C5A880] rounded-lg px-3 py-1.5 text-[10px] font-extrabold uppercase hover:bg-white transition"
                >
                  <Play className="h-3 w-3" />
                  <span>Next State</span>
                </button>
                <button
                  onClick={resetSimulatedDeliveryStep}
                  className="p-1.5 border border-stone-200 text-stone-405 hover:bg-neutral-50 rounded-lg"
                  title="Reset status"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </div>

          {/* Quick Addresses & Delivery courier */}
          <div className="space-y-6">
            
            {/* Courier info card */}
            <div className="bg-white p-5 rounded-2xl border border-[#e9e3d5]/60 shadow-sm space-y-4">
              <h4 className="font-serif text-xs font-bold text-[#1F1A13] uppercase tracking-wider pb-2 border-b border-[#FAF7F2]">
                Your Service Marshall
              </h4>

              <div className="flex items-center space-x-3.5">
                <div className="h-10 w-10 rounded-full bg-[#FAF0E1] text-[#C5A880] flex items-center justify-center text-sm font-bold font-serif">
                  A
                </div>
                <div>
                  <p className="text-xs font-bold text-[#1F1A13]">Asif Mughal</p>
                  <p className="text-[10px] text-stone-500">Royal Courier Marshall</p>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex items-center space-x-2.5 text-stone-605">
                  <Phone className="h-4 w-4 text-[#C5A880]" />
                  <a href="tel:03370338321" className="hover:underline">03370338321</a>
                </div>
                <div className="flex items-center space-x-2.5 text-stone-605">
                  <Clock className="h-4 w-4 text-[#C5A880]" />
                  <span>Estimated wait: ~22 min</span>
                </div>
              </div>
            </div>

            {/* Address coords card */}
            <div className="bg-white p-5 rounded-2xl border border-[#e9e3d5]/60 shadow-sm space-y-3">
              <h4 className="font-serif text-xs font-bold text-[#1F1A13] uppercase tracking-wider pb-2 border-b border-[#FAF7F2]">
                Target Destination
              </h4>

              <div className="flex items-start space-x-2.5 text-xs text-stone-600">
                <MapPin className="h-4.5 w-4.5 text-[#C5A880] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1F1A13]">{order.customerName}</p>
                  <p>{order.address}</p>
                </div>
              </div>

              <button
                onClick={() => setCurrentTab('menu')}
                className="w-full mt-2 rounded-lg border border-stone-200 py-2.5 text-[10px] font-bold tracking-wider text-stone-600 uppercase hover:bg-[#FAF7F2] transition"
              >
                Back To Main Menu
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
