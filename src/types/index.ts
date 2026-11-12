/**
 * Types for Queue to Quick - Saptagiri NPS University Canteen
 */

export type FoodCategory = 'All' | 'Meals' | 'Snacks' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  price: number; // in Indian Rupees (₹)
  category: 'Meals' | 'Snacks' | 'Drinks';
  image: string;
  available: boolean;
  isVeg: boolean;
  prepTimeMinutes: number;
  description: string;
  calories?: number;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export type OrderStatus =
  | 'Paid'
  | 'Preparing'
  | 'Ready for pickup'
  | 'Collected'
  | 'Expired'
  | 'Refund simulated';

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export type PaymentMethod =
  | 'UPI'
  | 'Campus Card'
  | 'Cash at Counter'
  | 'UPI Demo'
  | 'Cash at Counter Demo';

export interface Order {
  id: string;
  orderNumber: string; // e.g. QTQ-2401
  pickupCode: string; // e.g. C-14
  studentName: string;
  srn: string;
  department: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: OrderStatus;
  createdAt: number; // timestamp ms
  expiresAt: number; // timestamp ms
  collectedAt?: number;
  counterNumber: string;
  paymentMethod: PaymentMethod;
  simulatedRefund: boolean;
  specialInstructions?: string;
}

export interface StudentProfile {
  name: string;
  srn: string;
  department: string;
  email: string;
  phone: string;
  campusCardBalance: number;
  hostelBlock?: string;
  avatarUrl?: string;
}

export interface StaffProfile {
  staffId: string;
  name: string;
  role: string;
  counter: string;
  shift: string;
  avatarUrl?: string;
}

export interface InAppNotification {
  id: string;
  orderId: string;
  orderNumber: string;
  pickupCode: string;
  title: string;
  message: string;
  type: 'ready' | 'preparing' | 'expired' | 'info';
  timestamp: number;
  read: boolean;
}

