export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  price: number;
  rating: number;
  availability: boolean;
  isChefSpecial?: boolean;
  isBestSeller?: boolean;
  isTrending?: boolean;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: 'admin' | 'customer';
  address: string;
  loyaltyPoints: number;
  createdAt: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export type OrderStatus = 'Order Received' | 'Preparing Food' | 'Cooking' | 'Packed' | 'Out For Delivery' | 'Delivered';

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  address: string;
  items: CartItem[];
  subTotal: number;
  tax: number;
  deliveryFee: number;
  totalPrice: number;
  paymentMethod: 'Stripe' | 'PayPal' | 'Cash on Delivery';
  paymentStatus: 'Pending' | 'Paid';
  orderStatus: OrderStatus;
  createdAt: string;
}

export interface Reservation {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes?: string;
  status: 'Pending' | 'Approved' | 'Cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
  avatarUrl?: string;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  description: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalReservations: number;
  totalCustomers: number;
  monthlySales: { month: string; sales: number }[];
  categorySales: { name: string; value: number }[];
  popularItems: { name: string; count: number }[];
}
