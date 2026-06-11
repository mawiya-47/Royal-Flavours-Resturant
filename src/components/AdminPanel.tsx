import React, { useState, useEffect } from 'react';
import { MenuItem, Order, Reservation, User } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { 
  TrendingUp, Shield, Layers, ThumbsUp, CheckSquare, Plus, Edit, Trash, Check, X,
  Briefcase, Landmark, RefreshCw, BarChart3, Users as UsersIcon, ShoppingBag, Receipt 
} from 'lucide-react';

interface AdminPanelProps {
  initialMenu: MenuItem[];
  initialOrders: Order[];
  initialReservations: Reservation[];
  initialUsers: User[];
}

export default function AdminPanel({
  initialMenu,
  initialOrders,
  initialReservations,
  initialUsers
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'menu' | 'orders' | 'reservations' | 'users'>('analytics');

  const [menu, setMenu] = useState<MenuItem[]>(initialMenu);
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [users, setUsers] = useState<User[]>(initialUsers);

  // New menu item form state
  const [newDishName, setNewDishName] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('');
  const [newDishDesc, setNewDishDesc] = useState('');
  const [newDishCategory, setNewDishCategory] = useState('DESI FOOD');
  const [newDishImage, setNewDishImage] = useState('https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80');

  const [simulationStatus, setSimulationStatus] = useState('');

  // Fetch functions to refresh data from server
  const refreshAllStates = async () => {
    try {
      const responseMenu = await fetch('/api/menu');
      const dataMenu = await responseMenu.json();
      setMenu(dataMenu);

      const responseOrders = await fetch('/api/orders');
      const dataOrders = await responseOrders.json();
      setOrders(dataOrders);

      const responseReservations = await fetch('/api/reservations');
      const dataReservations = await responseReservations.json();
      setReservations(dataReservations);

      const responseUsers = await fetch('/api/users');
      const dataUsers = await responseUsers.json();
      setUsers(dataUsers);

      setSimulationStatus('Database synchronized with active memory.');
      setTimeout(() => setSimulationStatus(''), 4000);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    refreshAllStates();
  }, []);

  // Admin action handlers
  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const result = await response.json();
      if (result.success) {
        refreshAllStates();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateReservationStatus = async (resId: string, newStatus: 'Pending' | 'Approved' | 'Cancelled') => {
    try {
      const response = await fetch(`/api/reservations/${resId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const result = await response.json();
      if (result.success) {
        refreshAllStates();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateMenuItemSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDishName || !newDishPrice || !newDishDesc) return;

    try {
      const response = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newDishName,
          description: newDishDesc,
          image: newDishImage,
          price: parseFloat(newDishPrice),
          category: newDishCategory,
          rating: 4.8,
          isChefSpecial: false,
          isBestSeller: false,
          isTrending: true
        })
      });

      const result = await response.json();
      if (result.success) {
        setNewDishName('');
        setNewDishPrice('');
        setNewDishDesc('');
        refreshAllStates();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDeleteDish = async (dishId: string) => {
    try {
      const response = await fetch(`/api/menu/${dishId}`, {
        method: 'DELETE'
      });
      const result = await response.json();
      if (result.success) {
        refreshAllStates();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Recharts Analytics calculations
  const totalSalesVolume = orders.reduce((accum, o) => accum + o.totalPrice, 0);
  const activeOrdersCount = orders.filter((o) => o.orderStatus !== 'Delivered').length;
  const pendingReservationsCount = reservations.filter((r) => r.status === 'Pending').length;

  const salesByPaymentMethodData = [
    { name: 'COD', value: orders.filter(o => o.paymentMethod === 'Cash on Delivery').length },
    { name: 'Stripe', value: orders.filter(o => o.paymentMethod === 'Stripe').length },
    { name: 'PayPal', value: orders.filter(o => o.paymentMethod === 'PayPal').length },
  ];

  const categoryDistributionData = [
    { name: 'Desi', count: menu.filter(m => m.category === 'DESI FOOD').length },
    { name: 'BBQ', count: menu.filter(m => m.category === 'BBQ SECTION').length },
    { name: 'Chinese', count: menu.filter(m => m.category === 'CHINESE SECTION').length },
    { name: 'Continental', count: menu.filter(m => m.category === 'CONTINENTAL SECTION').length },
    { name: 'Fast Food', count: menu.filter(m => m.category === 'FAST FOOD').length },
    { name: 'Desserts', count: menu.filter(m => m.category === 'DESSERTS').length },
  ];

  const COLORS = ['#D4AF37', '#8B0000', '#2E8B57', '#4682B4', '#DA70D6', '#FFA500'];

  return (
    <section className="bg-[#FAF7F2] py-8 min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Banner */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-stone-900 text-white rounded-2xl border border-[#C5A880]/30 shadow-md gap-4">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-[#C5A880] rounded-lg text-stone-955 flex items-center justify-center font-bold">
              <Shield className="h-5 w-5 text-gray-900" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold">Royal Flavors Control Center</h2>
              <span className="text-[10px] text-stone-400 uppercase tracking-widest font-mono">Role: Authorized Admin</span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={refreshAllStates}
              className="flex items-center space-x-1.5 rounded-lg bg-stone-850 hover:bg-stone-800 border border-stone-800 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#C5A880] transition"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Refresh Databases</span>
            </button>
          </div>
        </div>

        {simulationStatus && (
          <p className="mt-3 text-xs text-green-700 bg-green-50 border border-green-150 p-2 rounded-lg animate-fade-in font-medium">
            {simulationStatus}
          </p>
        )}

        {/* Quick parameters cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-white p-5 rounded-2xl border border-stone-150 shadow-xs">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Gross Sales Realized</span>
            <div className="flex items-baseline space-x-1.5 mt-1">
              <span className="text-2xl font-mono font-extrabold text-[#1F1A13]">${totalSalesVolume.toFixed(2)}</span>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-stone-150 shadow-xs">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Active Deliveries</span>
            <div className="flex items-baseline space-x-1.5 mt-1">
              <span className="text-2xl font-mono font-extrabold text-amber-600">{activeOrdersCount} Queue</span>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-stone-150 shadow-xs">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Banquets to Approve</span>
            <div className="flex items-baseline space-x-1.5 mt-1">
              <span className="text-2xl font-mono font-extrabold text-[#C5A880]">{pendingReservationsCount} Table</span>
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-stone-150 shadow-xs">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Registered Diners</span>
            <div className="flex items-baseline space-x-1.5 mt-1">
              <span className="text-2xl font-mono font-extrabold text-[#1F1A13]">{users.length} Users</span>
            </div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap border-b border-stone-250 mt-8 gap-1">
          {[
            { id: 'analytics', label: 'Analytics Panel', icon: BarChart3 },
            { id: 'menu', label: 'Menu Catalog', icon: Layers },
            { id: 'orders', label: 'Orders queue', icon: Receipt },
            { id: 'reservations', label: 'Reservations', icon: Landmark },
            { id: 'users', label: 'User database', icon: UsersIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isTabActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-4.5 py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition ${
                  isTabActive 
                    ? 'border-[#C5A880] text-[#1F1A13] bg-white' 
                    : 'border-transparent text-stone-500 hover:text-[#1F1A13]'
                }`}
              >
                <Icon className="h-4 w-4 text-stone-405" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Inner Panel Viewers */}
        <div className="mt-8 bg-white rounded-2xl border border-stone-150 p-6 min-h-100">
          
          {/* 1. SECONDARY RECHARTS GRAPH OVERVIEW */}
          {activeTab === 'analytics' && (
            <div className="space-y-8 animate-fade-in">
              <div className="border-b border-neutral-100 pb-3">
                <h3 className="font-serif text-base font-bold text-[#1F1A13]">Visual Analytics & Statistics Graphs</h3>
                <p className="text-xs text-stone-500 mt-1">Real-time analytical graphs generated on simulated business indices.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Sales curve Line Chart */}
                <div className="border border-stone-150 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold uppercase text-stone-500 tracking-wider">Historical Sales Volumes</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={[
                          { name: 'Mon', revenue: totalSalesVolume * 0.12 },
                          { name: 'Tue', revenue: totalSalesVolume * 0.14 },
                          { name: 'Wed', revenue: totalSalesVolume * 0.11 },
                          { name: 'Thu', revenue: totalSalesVolume * 0.15 },
                          { name: 'Fri', revenue: totalSalesVolume * 0.18 },
                          { name: 'Sat', revenue: totalSalesVolume * 0.32 },
                          { name: 'Sun', revenue: totalSalesVolume * 0.28 },
                        ]}
                      >
                        <defs>
                          <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#C5A880" stopOpacity={0.4}/>
                            <stop offset="95%" stopColor="#C5A880" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" stroke="#685c4c" fontSize={11} />
                        <YAxis stroke="#685c4c" fontSize={11} />
                        <Tooltip />
                        <Area type="monotone" dataKey="revenue" stroke="#C5A880" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2.5} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Category volume bar chart */}
                <div className="border border-stone-150 p-4 rounded-xl space-y-3">
                  <h4 className="text-xs font-bold uppercase text-stone-500 tracking-wider">Dishes Category Stocks</h4>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={categoryDistributionData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" stroke="#685c4c" fontSize={11} />
                        <YAxis stroke="#685c4c" fontSize={11} />
                        <Tooltip />
                        <Bar dataKey="count" fill="#1F1A13" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 2. MENU CREATION / DISH LIST */}
          {activeTab === 'menu' && (
            <div className="space-y-8 animate-fade-in">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-3 border-b border-light-200">
                <div>
                  <h3 className="font-serif text-base font-bold text-[#1F1A13]">Menu Management & Addition</h3>
                  <p className="text-xs text-stone-550">Publish new custom dishes instantly to active public inventories.</p>
                </div>
              </div>

              {/* Create new item Form inline */}
              <form onSubmit={handleCreateMenuItemSubmit} className="bg-[#FAF7F2] p-5 rounded-xl border border-stone-150 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-stone-500">Dish Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dry Beef Chilli"
                    value={newDishName}
                    onChange={(e) => setNewDishName(e.target.value)}
                    className="w-full bg-white border border-stone-200 p-2 text-xs rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-stone-500">Price USD ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    placeholder="12.99"
                    value={newDishPrice}
                    onChange={(e) => setNewDishPrice(e.target.value)}
                    className="w-full bg-white border border-stone-200 p-2 text-xs rounded-lg"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-stone-500">Category Section</label>
                  <select
                    value={newDishCategory}
                    onChange={(e) => setNewDishCategory(e.target.value)}
                    className="w-full bg-white border border-stone-200 p-2 text-xs rounded-lg"
                  >
                    <option value="DESI FOOD">DESI FOOD</option>
                    <option value="BBQ SECTION">BBQ SECTION</option>
                    <option value="CHINESE SECTION">CHINESE SECTION</option>
                    <option value="CONTINENTAL SECTION">CONTINENTAL SECTION</option>
                    <option value="FAST FOOD">FAST FOOD</option>
                    <option value="SEAFOOD">SEAFOOD</option>
                    <option value="DESSERTS">DESSERTS</option>
                    <option value="DRINKS">DRINKS</option>
                  </select>
                </div>

                <div className="space-y-1 sm:col-span-2 md:col-span-3">
                  <label className="block text-[10px] uppercase font-bold text-stone-500">Dish Description Statement</label>
                  <input
                    type="text"
                    required
                    placeholder="Wood coal toasted beef cooked under green pepper and sweet traditional glaze..."
                    value={newDishDesc}
                    onChange={(e) => setNewDishDesc(e.target.value)}
                    className="w-full bg-white border border-stone-200 p-2 text-xs rounded-lg"
                  />
                </div>

                <div className="flex items-end justify-end md:col-span-1 pt-1.5">
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#1F1A13] border border-[#C5A880]/35 p-2 text-xs font-bold uppercase tracking-wider text-[#C5A880] hover:bg-[#332A1F] transition"
                  >
                    Load Dish
                  </button>
                </div>
              </form>

              {/* Menu items Grid list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {menu.map((dish) => (
                  <div key={dish.id} className="border border-stone-150 p-3 rounded-xl flex items-center justify-between space-x-2 bg-white hover:shadow transition">
                    <div className="flex items-center space-x-2.5 truncate">
                      <img 
                        src={dish.image} 
                        alt={dish.name} 
                        className="h-10 w-10 object-cover rounded-md"
                      />
                      <div className="truncate">
                        <p className="font-serif text-xs font-bold text-gray-800 truncate">{dish.name}</p>
                        <p className="text-[10px] text-amber-600 font-mono font-bold">${dish.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteDish(dish.id)}
                      className="p-1 px-2 border border-stone-200 rounded text-red-500 hover:bg-red-50 text-[10px]"
                      title="De-register"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* 3. ACTIVE ORDERS LIST */}
          {activeTab === 'orders' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-neutral-100 pb-3">
                <h3 className="font-serif text-base font-bold text-[#1F1A13]">Order Flow Dispatches</h3>
                <p className="text-xs text-stone-500 mt-1">Control active dispatch lines and progress status trackers.</p>
              </div>

              <div className="space-y-4 max-h-125 overflow-y-auto pr-2">
                {orders.map((ord) => (
                  <div key={ord.id} className="border border-stone-200 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-[#FAF7F2]/40 hover:bg-white transition">
                    
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-xs font-extrabold text-[#1F1A13] uppercase">{ord.id}</span>
                        <span className="rounded bg-stone-900 border border-amber-300 text-[9px] font-bold text-amber-405 px-1.5 py-0.5 uppercase">
                          {ord.paymentStatus}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-605 mt-1 leading-relaxed">
                        Customer: <strong className="text-stone-800">{ord.customerName}</strong> ({ord.phone}) <br />
                        Address: {ord.address}
                      </p>
                    </div>

                    {/* Change Status select dropdown */}
                    <div className="flex items-center space-x-3.5">
                      <span className="text-[10px] uppercase font-bold text-stone-400">Dispatch Status:</span>
                      
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                        className="bg-white border border-[#e9e3d5] p-1.5 text-xs text-[#1F1A13] rounded-lg outline-none"
                      >
                        <option value="Order Received">Order Received</option>
                        <option value="Preparing Food">Preparing Food</option>
                        <option value="Cooking">Cooking</option>
                        <option value="Packed">Packed</option>
                        <option value="Out For Delivery">Out For Delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. ACTIVE RESERVATIONS QUEUE */}
          {activeTab === 'reservations' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-neutral-100 pb-3">
                <h3 className="font-serif text-base font-bold text-[#1F1A13]">Banquets & Reservations</h3>
                <p className="text-xs text-stone-500 mt-1">Review dates slots, guest sizes, and toggle states.</p>
              </div>

              <div className="space-y-4 max-h-125 overflow-y-auto pr-2">
                {reservations.map((res) => (
                  <div key={res.id} className="border border-stone-200 p-4 rounded-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white hover:shadow-xs">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-serif text-xs font-bold text-gray-800 uppercase">{res.customerName}</span>
                        <span className="text-stone-400 text-xs">•</span>
                        <span className="text-xs text-stone-550 font-mono font-bold">{res.guests} Guests</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1">
                        Schedule: <strong className="text-stone-850">{res.date} on {res.time}</strong> <br />
                        Phone: {res.phone} • Email: {res.email} <br />
                        {res.notes && <span className="text-[10px] text-amber-600 block bg-amber-50 p-1 mt-1 rounded">Notes: "{res.notes}"</span>}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
                        res.status === 'Approved' 
                          ? 'bg-green-50 text-green-70s hover:opacity-90' 
                          : res.status === 'Cancelled' 
                            ? 'bg-red-50 text-red-700' 
                            : 'bg-amber-50 text-amber-70s'
                      }`}>
                        {res.status}
                      </span>
                      
                      <div className="flex space-x-1.5">
                        <button
                          onClick={() => handleUpdateReservationStatus(res.id, 'Approved')}
                          className="p-1 px-1.5 bg-green-600 text-white hover:bg-green-700 rounded text-xs"
                          title="Confirm"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleUpdateReservationStatus(res.id, 'Cancelled')}
                          className="p-1 px-1.5 bg-red-600 text-white hover:bg-red-700 rounded text-xs"
                          title="Cancel"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. REGISTERED CUSTOMERS DATABASE */}
          {activeTab === 'users' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-neutral-100 pb-3">
                <h3 className="font-serif text-base font-bold text-[#1F1A13]">Diners User Registry</h3>
                <p className="text-xs text-stone-550 mt-1">Audit customer credentials and reward loyalty allocations.</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-400 font-bold uppercase text-[9px] bg-[#FAF7F2]/50">
                      <th className="p-3">Customer Code</th>
                      <th className="p-3">Email Address</th>
                      <th className="p-3">Register Name</th>
                      <th className="p-3 text-center">Loyalty Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((u) => (
                      <tr key={u.id} className="border-b border-light-200 bg-white hover:bg-[#FAF7F2]/30">
                        <td className="p-3 font-mono text-gray-800 font-bold">{u.id}</td>
                        <td className="p-3 text-stone-550">{u.email}</td>
                        <td className="p-3 text-stone-850 font-bold">{u.fullName}</td>
                        <td className="p-3 text-center font-bold text-amber-600 font-mono">{u.loyaltyPoints} ★</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
