import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Featured from './components/Featured';
import MenuSection from './components/MenuSection';
import CartModal from './components/CartModal';
import CheckoutView from './components/CheckoutView';
import OrderTrackingView from './components/OrderTrackingView';
import ReservationSection from './components/ReservationSection';
import AboutView from './components/AboutView';
import GalleryView from './components/GalleryView';
import ReviewsView from './components/ReviewsView';
import ContactSection from './components/ContactSection';
import AdminPanel from './components/AdminPanel';
import LoginView from './components/LoginView';
import CustomerDashboard from './components/CustomerDashboard';

import { MenuItem, User, CartItem, Order, Reservation, Review } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<MenuItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState<number>(0);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);

  // Database synchronizers matching mock records
  const [dbMenu, setDbMenu] = useState<MenuItem[]>([]);
  const [dbOrders, setDbOrders] = useState<Order[]>([]);
  const [dbReservations, setDbReservations] = useState<Reservation[]>([]);
  const [dbUsers, setDbUsers] = useState<User[]>([]);

  const fetchDatabaseFromBackend = async () => {
    try {
      const respMenu = await fetch('/api/menu');
      const menuData = await respMenu.json();
      setDbMenu(menuData);

      const respOrders = await fetch('/api/orders');
      const ordersData = await respOrders.json();
      setDbOrders(ordersData);

      const respReservations = await fetch('/api/reservations');
      const reservationsData = await respReservations.json();
      setDbReservations(reservationsData);

      const respUsers = await fetch('/api/users');
      const usersData = await respUsers.json();
      setDbUsers(usersData);
    } catch (err) {
      console.error('Failed to load backend databases', err);
    }
  };

  useEffect(() => {
    fetchDatabaseFromBackend();
  }, []);

  // Shopping cart functions
  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((c) => c.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((c) =>
          c.menuItem.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [...prevCart, { menuItem: item, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prevCart) =>
      prevCart
        .map((c) => {
          if (c.menuItem.id === id) {
            const newQty = c.quantity + delta;
            return { ...c, quantity: newQty };
          }
          return c;
        })
        .filter((c) => c.quantity > 0)
    );
  };

  const removeFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((c) => c.menuItem.id !== id));
  };

  const clearCart = () => {
    setCart([]);
    setCouponDiscount(0);
  };

  const toggleFavorite = (item: MenuItem) => {
    setFavorites((prevFavs) => {
      const exists = prevFavs.some((f) => f.id === item.id);
      if (exists) {
        return prevFavs.filter((f) => f.id !== item.id);
      }
      return [...prevFavs, item];
    });
  };

  // Auth helper
  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    fetchDatabaseFromBackend(); // refresh state
  };

  const logout = () => {
    setUser(null);
    setCurrentTab('home');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between frosted-bg font-sans antialiased text-[#2a2a2a]">
      
      {/* Central navigation header */}
      <Header
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        user={user}
        logout={logout}
        cart={cart}
        setCartOpen={setCartOpen}
        favoritesCount={favorites.length}
      />

      {/* Cart Sliding Drawer sheet */}
      <CartModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        setCurrentTab={setCurrentTab}
        couponDiscount={couponDiscount}
        setCouponDiscount={setCouponDiscount}
      />

      {/* Main page content dispatcher */}
      <main className="grow">
        {currentTab === 'home' && (
          <div className="animate-fade-in space-y-0">
            <Hero setCurrentTab={setCurrentTab} />
            <Featured
              menu={dbMenu}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
              setCurrentTab={setCurrentTab}
            />
          </div>
        )}

        {currentTab === 'menu' && (
          <div className="animate-fade-in animate-duration-300">
            <MenuSection
              menu={dbMenu}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          </div>
        )}

        {currentTab === 'reservation' && <ReservationSection />}

        {currentTab === 'about' && <AboutView />}

        {currentTab === 'gallery' && <GalleryView />}

        {currentTab === 'reviews' && <ReviewsView user={user} />}

        {currentTab === 'contact' && <ContactSection />}

        {currentTab === 'login' && (
          <LoginView 
            onLoginSuccess={handleLoginSuccess} 
            setCurrentTab={setCurrentTab} 
          />
        )}

        {currentTab === 'dashboard' && (
          <CustomerDashboard 
            user={user} 
            setCurrentTab={setCurrentTab} 
          />
        )}

        {currentTab === 'tracking' && (
          <OrderTrackingView 
            activeOrder={activeOrder} 
            setCurrentTab={setCurrentTab} 
          />
        )}

        {currentTab === 'checkout' && (
          <CheckoutView
            user={user}
            cart={cart}
            clearCart={clearCart}
            couponDiscount={couponDiscount}
            setCurrentTab={setCurrentTab}
            setActiveOrder={setActiveOrder}
          />
        )}

        {currentTab === 'admin' && (
          <AdminPanel
            initialMenu={dbMenu}
            initialOrders={dbOrders}
            initialReservations={dbReservations}
            initialUsers={dbUsers}
          />
        )}
      </main>

      {/* Master gourmet footer with developer signature */}
      <Footer setCurrentTab={setCurrentTab} />

    </div>
  );
}
