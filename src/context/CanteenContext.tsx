/**
 * Canteen State Management Context
 * Real-time state syncing via LocalStorage and BroadcastChannel
 * Live expiry timer checks, cart management, and order status workflow
 */
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  MenuItem,
  CartItem,
  Order,
  OrderStatus,
  StudentProfile,
  InAppNotification,
} from '../types/index.ts';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_ORDERS,
  SAMPLE_STUDENT,
  DEFAULT_RECEIPT_VALIDITY_MINUTES,
} from '../data/menuData.ts';

interface CanteenContextType {
  // Menu
  menuItems: MenuItem[];
  // Cart
  cart: CartItem[];
  addItemToCart: (item: MenuItem, qty?: number) => void;
  updateCartQuantity: (itemId: string, delta: number) => void;
  removeItemFromCart: (itemId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;

  // Student auth
  currentStudent: StudentProfile | null;
  signInStudent: (student: StudentProfile) => void;
  signOutStudent: () => void;

  // Navigation & View mode
  viewMode: 'student' | 'staff';
  setViewMode: (mode: 'student' | 'staff') => void;
  currentTab: 'menu' | 'my-orders' | 'order-history' | 'profile';
  setCurrentTab: (tab: 'menu' | 'my-orders' | 'order-history' | 'profile') => void;

  // Orders
  orders: Order[];
  activeOrderId: string | null;
  setActiveOrderId: (id: string | null) => void;
  activeOrder: Order | null;
  burstOrder: Order | null;
  triggerFoodBurst: (order: Order) => void;
  clearFoodBurst: () => void;
  placeOrder: (
    paymentMethod: 'UPI Demo' | 'Campus Card' | 'Cash at Counter Demo',
    specialInstructions?: string
  ) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  reorderItems: (order: Order) => void;

  // Settings & Demo controls
  receiptValidityMinutes: number;
  setReceiptValidityMinutes: (mins: number) => void;
  floatingFoodsEnabled: boolean;
  setFloatingFoodsEnabled: (enabled: boolean) => void;
  resetDemoData: () => void;

  // In-app notifications
  notifications: InAppNotification[];
  dismissNotification: (id: string) => void;
  addNotification: (notification: Omit<InAppNotification, 'id' | 'timestamp' | 'read'>) => void;
}

const CanteenContext = createContext<CanteenContextType | undefined>(undefined);

const ORDERS_STORAGE_KEY = 'qtq_canteen_orders_v1';
const STUDENT_STORAGE_KEY = 'qtq_canteen_student_v1';
const VALIDITY_STORAGE_KEY = 'qtq_receipt_validity_v1';
const SYNC_CHANNEL_NAME = 'qtq_canteen_sync_channel';

export const CanteenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Menu Items (editable centrally)
  const [menuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);

  // Cart
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Student Profile (persisted or default to SAMPLE_STUDENT for smooth demo)
  const [currentStudent, setCurrentStudent] = useState<StudentProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STUDENT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : SAMPLE_STUDENT;
    } catch {
      return SAMPLE_STUDENT;
    }
  });

  // View Mode: 'student' or 'staff'
  const [viewMode, setViewMode] = useState<'student' | 'staff'>('student');
  const [currentTab, setCurrentTab] = useState<'menu' | 'my-orders' | 'order-history' | 'profile'>('menu');

  // Configurable receipt validity period (minutes)
  const [receiptValidityMinutes, setReceiptValidityMinutesState] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(VALIDITY_STORAGE_KEY);
      return saved ? Number(saved) : DEFAULT_RECEIPT_VALIDITY_MINUTES;
    } catch {
      return DEFAULT_RECEIPT_VALIDITY_MINUTES;
    }
  });

  const setReceiptValidityMinutes = (mins: number) => {
    setReceiptValidityMinutesState(mins);
    try {
      localStorage.setItem(VALIDITY_STORAGE_KEY, String(mins));
    } catch {}
  };

  // Floating food characters toggle
  const [floatingFoodsEnabled, setFloatingFoodsEnabled] = useState(true);

  // Helper to sanitize any legacy /src/assets/ image paths to /assets/
  const sanitizeOrderImages = (orderList: Order[]): Order[] => {
    const itemImageMap = new Map(INITIAL_MENU_ITEMS.map((m) => [m.id, m.image]));
    return orderList.map((ord) => ({
      ...ord,
      items: ord.items.map((it) => ({
        ...it,
        image: itemImageMap.get(it.menuItemId) || (it.image ? it.image.replace(/^\/src\/assets\//, '/assets/') : it.image),
      })),
    }));
  };

  // Orders List
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return sanitizeOrderImages(parsed);
        }
      }
      return INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  // Active viewed order (for receipt modal or tracking)
  const [activeOrderId, setActiveOrderId] = useState<string | null>(() => {
    // default to first active order for sample student if present
    const firstActive = INITIAL_ORDERS.find(
      (o) => o.studentName === 'Aditya Sharma' && (o.status === 'Ready for pickup' || o.status === 'Preparing' || o.status === 'Paid')
    );
    return firstActive ? firstActive.id : null;
  });

  // Food burst celebratory animation order
  const [burstOrder, setBurstOrder] = useState<Order | null>(null);

  const triggerFoodBurst = useCallback((order: Order) => {
    setBurstOrder(order);
  }, []);

  const clearFoodBurst = useCallback(() => {
    setBurstOrder(null);
  }, []);

  // In-app notifications
  const [notifications, setNotifications] = useState<InAppNotification[]>([
    {
      id: 'notif-welcome',
      orderId: 'ord-initial-1',
      orderNumber: 'QTQ-4102',
      pickupCode: 'A-12',
      title: 'Demo Notification System Active',
      message: 'Orders marked "Ready for pickup" by canteen staff will alert you right here!',
      type: 'info',
      timestamp: Date.now() - 20000,
      read: false,
    },
  ]);

  // Persist orders to localStorage
  const saveOrders = useCallback((newOrders: Order[]) => {
    setOrders(newOrders);
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(newOrders));
    } catch {}
  }, []);

  // Broadcast Channel setup for multi-tab sync
  useEffect(() => {
    let channel: BroadcastChannel | null = null;
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
        channel.onmessage = (event) => {
          if (event.data?.type === 'ORDERS_UPDATED' && Array.isArray(event.data.orders)) {
            setOrders(event.data.orders);
          }
          if (event.data?.type === 'NEW_NOTIFICATION' && event.data.notification) {
            setNotifications((prev) => [event.data.notification, ...prev]);
          }
        };
      }
    } catch {}

    return () => {
      if (channel) channel.close();
    };
  }, []);

  const broadcastOrders = useCallback((updatedOrders: Order[]) => {
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
        channel.postMessage({ type: 'ORDERS_UPDATED', orders: updatedOrders });
        channel.close();
      }
    } catch {}
  }, []);

  const addNotification = useCallback((notif: Omit<InAppNotification, 'id' | 'timestamp' | 'read'>) => {
    const fullNotification: InAppNotification = {
      ...notif,
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: Date.now(),
      read: false,
    };
    setNotifications((prev) => [fullNotification, ...prev]);

    // Broadcast to other tabs
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        const channel = new BroadcastChannel(SYNC_CHANNEL_NAME);
        channel.postMessage({ type: 'NEW_NOTIFICATION', notification: fullNotification });
        channel.close();
      }
    } catch {}
  }, []);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  // Auto-expire orders whose receipt validity has elapsed without being collected
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      let hasChanges = false;

      setOrders((prevOrders) => {
        const updated = prevOrders.map((ord) => {
          if (
            ord.status !== 'Collected' &&
            ord.status !== 'Expired' &&
            ord.status !== 'Refund simulated' &&
            now > ord.expiresAt
          ) {
            hasChanges = true;
            addNotification({
              orderId: ord.id,
              orderNumber: ord.orderNumber,
              pickupCode: ord.pickupCode,
              title: `Order #${ord.orderNumber} Expired`,
              message: `Receipt validity elapsed before counter collection. Simulated refund of ₹${ord.total} marked.`,
              type: 'expired',
            });
            return {
              ...ord,
              status: 'Expired' as OrderStatus,
              simulatedRefund: true,
            };
          }
          return ord;
        });

        if (hasChanges) {
          try {
            localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
            broadcastOrders(updated);
          } catch {}
          return updated;
        }
        return prevOrders;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [addNotification, broadcastOrders]);

  // Cart operations
  const addItemToCart = useCallback((item: MenuItem, qty: number = 1) => {
    if (!item.available) return;
    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.menuItem.id === item.id);
      if (existing) {
        return prevCart.map((ci) =>
          ci.menuItem.id === item.id ? { ...ci, quantity: ci.quantity + qty } : ci
        );
      }
      return [...prevCart, { menuItem: item, quantity: qty }];
    });
  }, []);

  const updateCartQuantity = useCallback((itemId: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((ci) => {
          if (ci.menuItem.id === itemId) {
            const nextQty = ci.quantity + delta;
            return nextQty > 0 ? { ...ci, quantity: nextQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[];
    });
  }, []);

  const removeItemFromCart = useCallback((itemId: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.menuItem.id !== itemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0),
    [cart]
  );

  // Student profile operations
  const signInStudent = useCallback((student: StudentProfile) => {
    setCurrentStudent(student);
    try {
      localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(student));
    } catch {}
  }, []);

  const signOutStudent = useCallback(() => {
    setCurrentStudent(null);
    try {
      localStorage.removeItem(STUDENT_STORAGE_KEY);
    } catch {}
  }, []);

  // Place Order
  const placeOrder = useCallback(
    (
      paymentMethod: 'UPI Demo' | 'Campus Card' | 'Cash at Counter Demo',
      specialInstructions?: string
    ): Order => {
      const now = Date.now();
      const expiresAt = now + receiptValidityMinutes * 60 * 1000;
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const codeLetter = ['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)];
      const codeNum = String(Math.floor(10 + Math.random() * 90));
      const pickupCode = `${codeLetter}-${codeNum}`;
      const counterNumber = `Counter ${Math.floor(1 + Math.random() * 2)}`;

      const orderItems = cart.map((ci) => ({
        menuItemId: ci.menuItem.id,
        name: ci.menuItem.name,
        price: ci.menuItem.price,
        quantity: ci.quantity,
        image: ci.menuItem.image,
      }));

      const newOrder: Order = {
        id: `ord-${now}`,
        orderNumber: `QTQ-${randomNum}`,
        pickupCode,
        studentName: currentStudent?.name || 'Student Guest',
        srn: currentStudent?.srn || 'SNPSU2024CS089',
        department: currentStudent?.department || 'B.Tech Engineering',
        items: orderItems,
        subtotal: cartTotal,
        tax: 0,
        total: cartTotal,
        status: 'Paid',
        createdAt: now,
        expiresAt,
        counterNumber,
        paymentMethod,
        simulatedRefund: false,
        specialInstructions: specialInstructions || undefined,
      };

      setOrders((prev) => {
        const nextOrders = [newOrder, ...prev];
        saveOrders(nextOrders);
        broadcastOrders(nextOrders);
        return nextOrders;
      });

      // Clear cart and set active order
      clearCart();
      setIsCartDrawerOpen(false);
      setActiveOrderId(newOrder.id);
      setBurstOrder(newOrder); // Triggers explosive food particles burst!
      setCurrentTab('my-orders');

      addNotification({
        orderId: newOrder.id,
        orderNumber: newOrder.orderNumber,
        pickupCode: newOrder.pickupCode,
        title: `Order #${newOrder.orderNumber} Confirmed!`,
        message: `Pickup Code: ${newOrder.pickupCode}. Validity: ${receiptValidityMinutes} mins. Kitchen has received your order.`,
        type: 'preparing',
      });

      return newOrder;
    },
    [cart, cartTotal, currentStudent, receiptValidityMinutes, saveOrders, broadcastOrders, clearCart, addNotification]
  );

  // Update order status (called by canteen staff display or simulation)
  const updateOrderStatus = useCallback(
    (orderId: string, newStatus: OrderStatus) => {
      setOrders((prevOrders) => {
        const targetOrder = prevOrders.find((o) => o.id === orderId);
        if (!targetOrder) return prevOrders;

        const updated = prevOrders.map((ord) => {
          if (ord.id === orderId) {
            return {
              ...ord,
              status: newStatus,
              collectedAt: newStatus === 'Collected' ? Date.now() : ord.collectedAt,
              simulatedRefund: newStatus === 'Refund simulated' || (newStatus === 'Expired' && ord.simulatedRefund),
            };
          }
          return ord;
        });

        saveOrders(updated);
        broadcastOrders(updated);

        // Notify student if ready for pickup
        if (newStatus === 'Ready for pickup') {
          addNotification({
            orderId: targetOrder.id,
            orderNumber: targetOrder.orderNumber,
            pickupCode: targetOrder.pickupCode,
            title: `🔔 ORDER READY FOR PICKUP!`,
            message: `Order #${targetOrder.orderNumber} (${targetOrder.pickupCode}) is ready at ${targetOrder.counterNumber}. Please show your code to collect!`,
            type: 'ready',
          });
        } else if (newStatus === 'Preparing') {
          addNotification({
            orderId: targetOrder.id,
            orderNumber: targetOrder.orderNumber,
            pickupCode: targetOrder.pickupCode,
            title: `Kitchen Preparing Order #${targetOrder.orderNumber}`,
            message: `Staff at ${targetOrder.counterNumber} started preparing your fresh food.`,
            type: 'preparing',
          });
        } else if (newStatus === 'Collected') {
          addNotification({
            orderId: targetOrder.id,
            orderNumber: targetOrder.orderNumber,
            pickupCode: targetOrder.pickupCode,
            title: `Order Collected · Enjoy your meal!`,
            message: `Order #${targetOrder.orderNumber} has been verified and picked up.`,
            type: 'info',
          });
        }

        return updated;
      });
    },
    [saveOrders, broadcastOrders, addNotification]
  );

  // Quick reorder
  const reorderItems = useCallback((order: Order) => {
    order.items.forEach((item) => {
      const match = INITIAL_MENU_ITEMS.find((m) => m.id === item.menuItemId || m.name === item.name);
      if (match) {
        addItemToCart(match, item.quantity);
      }
    });
    setIsCartDrawerOpen(true);
  }, [addItemToCart]);

  // Reset demo data
  const resetDemoData = useCallback(() => {
    setOrders(INITIAL_ORDERS);
    saveOrders(INITIAL_ORDERS);
    broadcastOrders(INITIAL_ORDERS);
    setCurrentStudent(SAMPLE_STUDENT);
    setCart([]);
    setActiveOrderId(INITIAL_ORDERS[0].id);
    addNotification({
      orderId: 'reset',
      orderNumber: 'SYS-01',
      pickupCode: 'DEMO',
      title: 'Demo Data Reset',
      message: 'Initial 10 menu items and sample orders restored for live demonstration.',
      type: 'info',
    });
  }, [saveOrders, broadcastOrders, addNotification]);

  const activeOrder = useMemo(
    () => orders.find((o) => o.id === activeOrderId) || null,
    [orders, activeOrderId]
  );

  return (
    <CanteenContext.Provider
      value={{
        menuItems,
        cart,
        addItemToCart,
        updateCartQuantity,
        removeItemFromCart,
        clearCart,
        cartCount,
        cartTotal,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        currentStudent,
        signInStudent,
        signOutStudent,
        viewMode,
        setViewMode,
        currentTab,
        setCurrentTab,
        orders,
        activeOrderId,
        setActiveOrderId,
        activeOrder,
        burstOrder,
        triggerFoodBurst,
        clearFoodBurst,
        placeOrder,
        updateOrderStatus,
        reorderItems,
        receiptValidityMinutes,
        setReceiptValidityMinutes,
        floatingFoodsEnabled,
        setFloatingFoodsEnabled,
        resetDemoData,
        notifications,
        dismissNotification,
        addNotification,
      }}
    >
      {children}
    </CanteenContext.Provider>
  );
};

export const useCanteen = () => {
  const context = useContext(CanteenContext);
  if (!context) {
    throw new Error('useCanteen must be used within a CanteenProvider');
  }
  return context;
};
