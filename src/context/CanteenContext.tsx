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
  StaffProfile,
  PaymentMethod,
  InAppNotification,
} from '../types/index.ts';
import {
  INITIAL_MENU_ITEMS,
  INITIAL_ORDERS,
  SAMPLE_STUDENT,
  SAMPLE_STAFF,
  DEFAULT_RECEIPT_VALIDITY_MINUTES,
} from '../data/menuData.ts';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  OperationType,
  handleFirestoreError,
  clampString,
  sanitizeId,
  sanitizeCode,
  normalizePaymentMethod,
} from '../lib/firebase.ts';

export type CanteenViewMode = 'landing' | 'student' | 'staff' | 'student-login' | 'staff-login' | '404';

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

  // Student & Firebase Google auth
  currentStudent: StudentProfile | null;
  firebaseUser: User | null;
  isAuthReady: boolean;
  authLoading: boolean;
  authError: string | null;
  clearAuthError: () => void;
  signInWithGoogle: () => Promise<boolean>;
  signInStudent: (student: StudentProfile) => void;
  signOutStudent: () => void;

  // Staff auth
  currentStaff: StaffProfile | null;
  signInStaff: (staff: StaffProfile) => void;
  signOutStaff: () => void;

  // Navigation & View mode
  viewMode: CanteenViewMode;
  setViewMode: (mode: CanteenViewMode) => void;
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
    paymentMethod: PaymentMethod,
    specialInstructions?: string
  ) => Order;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  reorderItems: (order: Order) => void;

  // Settings & System controls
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
const STAFF_STORAGE_KEY = 'qtq_canteen_staff_v1';
const VALIDITY_STORAGE_KEY = 'qtq_receipt_validity_v1';
const SYNC_CHANNEL_NAME = 'qtq_canteen_sync_channel';

export const CanteenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Menu Items (editable centrally)
  const [menuItems] = useState<MenuItem[]>(INITIAL_MENU_ITEMS);

  // Cart
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  // Student Profile
  const [currentStudent, setCurrentStudent] = useState<StudentProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STUDENT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : SAMPLE_STUDENT;
    } catch {
      return SAMPLE_STUDENT;
    }
  });

  // Staff Profile
  const [currentStaff, setCurrentStaff] = useState<StaffProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STAFF_STORAGE_KEY);
      return saved ? JSON.parse(saved) : (SAMPLE_STAFF[0] as StaffProfile);
    } catch {
      return (SAMPLE_STAFF[0] as StaffProfile);
    }
  });

  // Firebase Google Auth state
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [isAuthReady, setIsAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const clearAuthError = useCallback(() => setAuthError(null), []);

  // View Mode: 'landing' | 'student' | 'staff' | 'student-login' | 'staff-login' | '404'
  const [viewMode, setViewModeState] = useState<CanteenViewMode>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/404' || hash === '#404') return '404';
      if (path === '/staff' || hash === '#staff') return 'staff';
      if (path === '/staff-login' || hash === '#staff-login') return 'staff-login';
      if (path === '/student-login' || hash === '#student-login') return 'student-login';
      if (path === '/menu' || hash === '#menu' || hash === '#student') return 'student';
      if (path === '/landing' || hash === '#landing') return 'landing';
    }
    return 'landing';
  });

  const setViewMode = useCallback((mode: CanteenViewMode) => {
    setViewModeState(mode);
    if (typeof window !== 'undefined') {
      try {
        if (mode === '404') window.location.hash = '#404';
        else if (mode === 'staff') window.location.hash = '#staff';
        else if (mode === 'staff-login') window.location.hash = '#staff-login';
        else if (mode === 'student-login') window.location.hash = '#student-login';
        else if (mode === 'student') window.location.hash = '#menu';
        else if (mode === 'landing') window.location.hash = '#landing';
      } catch {}
    }
  }, []);

  // Listen for hash changes
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (hash === '#404') setViewModeState('404');
      else if (hash === '#staff') setViewModeState('staff');
      else if (hash === '#staff-login') setViewModeState('staff-login');
      else if (hash === '#student-login') setViewModeState('student-login');
      else if (hash === '#student' || hash === '#menu') setViewModeState('student');
      else if (hash === '#landing' || hash === '') setViewModeState('landing');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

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
  // INITIALIZES TO NULL SO NO RECEIPT MODAL OPENS UNPROMPTED ON SITE LOAD!
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);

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
      title: 'Live Canteen System Online',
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

  // Sync Firebase Auth state & load/create Firestore user profile
  const syncUserProfileWithFirestore = useCallback(async (user: User): Promise<StudentProfile> => {
    const safeUid = sanitizeId(user.uid);
    const userRef = doc(db, 'users', safeUid);
    const path = `users/${safeUid}`;
    const derivedSrn = sanitizeCode(`SNPSU${safeUid.slice(0, 6)}`, 32, 'SNPSU2024CS089');
    const fallbackProfile: StudentProfile = {
      name: clampString(user.displayName || 'Student Scholar', 100, 'Student Scholar'),
      srn: derivedSrn,
      department: 'Computer Science & Engineering',
      email: clampString(user.email || 'student@saptagiri.edu.in', 160, 'student@saptagiri.edu.in'),
      phone: clampString(user.phoneNumber || '+91 98765 43210', 30),
      campusCardBalance: 500,
      hostelBlock: 'Saptagiri University Campus',
      avatarUrl: clampString(user.photoURL || '', 500) || undefined,
    };

    try {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const data = snap.data();
        return {
          name: typeof data.name === 'string' ? data.name : fallbackProfile.name,
          srn: typeof data.srn === 'string' ? data.srn : fallbackProfile.srn,
          department: typeof data.department === 'string' ? data.department : fallbackProfile.department,
          email: typeof data.email === 'string' ? data.email : fallbackProfile.email,
          phone: typeof data.phone === 'string' ? data.phone : fallbackProfile.phone,
          campusCardBalance:
            typeof data.campusCardBalance === 'number' ? data.campusCardBalance : fallbackProfile.campusCardBalance,
          hostelBlock: typeof data.hostelBlock === 'string' ? data.hostelBlock : fallbackProfile.hostelBlock,
          avatarUrl: typeof data.avatarUrl === 'string' ? data.avatarUrl : fallbackProfile.avatarUrl,
        };
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
    }

    if (user.emailVerified && user.email) {
      try {
        const createPayload: Record<string, unknown> = {
          uid: safeUid,
          name: fallbackProfile.name,
          email: fallbackProfile.email,
          srn: fallbackProfile.srn,
          department: fallbackProfile.department,
          phone: fallbackProfile.phone,
          campusCardBalance: fallbackProfile.campusCardBalance,
          hostelBlock: fallbackProfile.hostelBlock || 'Saptagiri University Campus',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (fallbackProfile.avatarUrl) {
          createPayload.avatarUrl = fallbackProfile.avatarUrl;
        }
        await setDoc(userRef, createPayload);
      } catch (error) {
        handleFirestoreError(error, OperationType.CREATE, path);
      }
    }

    return fallbackProfile;
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const profile = await syncUserProfileWithFirestore(user);
          setCurrentStudent(profile);
          try {
            localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(profile));
          } catch {}
        } catch (err) {
          console.error('Failed to sync user profile:', err);
        }
      }
      setIsAuthReady(true);
    });

    return () => unsubscribe();
  }, [syncUserProfileWithFirestore]);

  // Real-time Firestore orders listener for signed-in Google users
  useEffect(() => {
    if (!isAuthReady || !firebaseUser) return;

    const ordersQuery = query(
      collection(db, 'orders'),
      where('userId', '==', firebaseUser.uid)
    );

    const unsubscribe = onSnapshot(
      ordersQuery,
      (snapshot) => {
        const remoteOrders: Order[] = snapshot.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: typeof d.id === 'string' ? d.id : docSnap.id,
            orderNumber: typeof d.orderNumber === 'string' ? d.orderNumber : 'QTQ-0000',
            pickupCode: typeof d.pickupCode === 'string' ? d.pickupCode : 'A-01',
            studentName: typeof d.studentName === 'string' ? d.studentName : 'Student',
            srn: typeof d.srn === 'string' ? d.srn : 'SNPSU2024CS089',
            department: typeof d.department === 'string' ? d.department : 'Engineering',
            items: Array.isArray(d.items) ? d.items : [],
            subtotal: typeof d.subtotal === 'number' ? d.subtotal : 0,
            tax: typeof d.tax === 'number' ? d.tax : 0,
            total: typeof d.total === 'number' ? d.total : 0,
            status: d.status as OrderStatus,
            createdAt: typeof d.createdAtMs === 'number' ? d.createdAtMs : Date.now(),
            expiresAt: typeof d.expiresAt === 'number' ? d.expiresAt : Date.now() + 900000,
            collectedAt: typeof d.collectedAt === 'number' ? d.collectedAt : undefined,
            counterNumber: typeof d.counterNumber === 'string' ? d.counterNumber : 'Counter 1',
            paymentMethod: (d.paymentMethod as PaymentMethod) || 'UPI',
            simulatedRefund: Boolean(d.simulatedRefund),
            specialInstructions:
              typeof d.specialInstructions === 'string' ? d.specialInstructions : undefined,
          };
        });

        if (remoteOrders.length > 0) {
          setOrders((prev) => {
            const remoteIds = new Set(remoteOrders.map((r) => r.id));
            const localOnly = prev.filter((p) => !remoteIds.has(p.id));
            const merged = sanitizeOrderImages([...remoteOrders, ...localOnly]).sort(
              (a, b) => b.createdAt - a.createdAt
            );
            try {
              localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(merged));
            } catch {}
            return merged;
          });
        }
      },
      (error) => {
        handleFirestoreError(error, OperationType.LIST, 'orders');
      }
    );

    return () => unsubscribe();
  }, [isAuthReady, firebaseUser]);

  // Real Google Authentication via Firebase popup
  const signInWithGoogle = useCallback(async (): Promise<boolean> => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const profile = await syncUserProfileWithFirestore(user);
      setCurrentStudent(profile);
      try {
        localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(profile));
      } catch {}
      setViewMode('student');
      setCurrentTab('menu');
      return true;
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code || '';
      if (code === 'auth/popup-closed-by-user') {
        setAuthError('Sign-in window was closed before completing Google authentication.');
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Popup was blocked by your browser. Please allow popups and try again.');
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError('This domain is not yet authorized in Firebase Auth settings.');
      } else {
        setAuthError('Unable to sign in with Google right now. Please try again.');
      }
      console.error('Google Sign-In error:', error);
      return false;
    } finally {
      setAuthLoading(false);
    }
  }, [syncUserProfileWithFirestore, setViewMode]);

  // Student profile operations
  const signInStudent = useCallback(
    (student: StudentProfile) => {
      setCurrentStudent(student);
      try {
        localStorage.setItem(STUDENT_STORAGE_KEY, JSON.stringify(student));
      } catch {}

      if (auth.currentUser && auth.currentUser.emailVerified) {
        const safeUid = sanitizeId(auth.currentUser.uid);
        const userRef = doc(db, 'users', safeUid);
        const clampedBalance = Math.min(50000, Math.max(0, Number(student.campusCardBalance) || 0));
        updateDoc(userRef, {
          campusCardBalance: clampedBalance,
          updatedAt: serverTimestamp(),
        }).catch((err) => {
          console.warn('Skipped Firestore balance sync:', err);
        });
      }
    },
    []
  );

  const signOutStudent = useCallback(() => {
    if (auth.currentUser) {
      firebaseSignOut(auth).catch((err) => console.error('Firebase signOut error:', err));
    }
    setCurrentStudent(null);
    setViewMode('landing');
    try {
      localStorage.removeItem(STUDENT_STORAGE_KEY);
    } catch {}
  }, [setViewMode]);

  // Staff profile operations
  const signInStaff = useCallback((staff: StaffProfile) => {
    setCurrentStaff(staff);
    try {
      localStorage.setItem(STAFF_STORAGE_KEY, JSON.stringify(staff));
    } catch {}
  }, []);

  const signOutStaff = useCallback(() => {
    setCurrentStaff(null);
    try {
      localStorage.removeItem(STAFF_STORAGE_KEY);
    } catch {}
  }, []);

  // Place Order
  const placeOrder = useCallback(
    (
      paymentMethod: PaymentMethod,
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

      // Persist order to Firestore if signed in with verified Google account
      if (auth.currentUser && auth.currentUser.emailVerified && newOrder.items.length > 0) {
        const safeOrderId = sanitizeId(newOrder.id);
        const safeUid = sanitizeId(auth.currentUser.uid);
        const orderRef = doc(db, 'orders', safeOrderId);
        const firestorePayload: Record<string, unknown> = {
          id: safeOrderId,
          userId: safeUid,
          orderNumber: sanitizeCode(newOrder.orderNumber, 32, 'QTQ-1000'),
          pickupCode: sanitizeCode(newOrder.pickupCode, 16, 'A-10'),
          studentName: clampString(newOrder.studentName, 100, 'Student'),
          srn: sanitizeCode(newOrder.srn, 32, 'SNPSU2024CS089'),
          department: clampString(newOrder.department, 100, 'Engineering'),
          items: newOrder.items.slice(0, 20),
          subtotal: Math.min(50000, Math.max(0, newOrder.subtotal)),
          tax: Math.min(10000, Math.max(0, newOrder.tax)),
          total: Math.min(60000, Math.max(0, newOrder.total)),
          status: 'Paid',
          createdAtMs: newOrder.createdAt,
          expiresAt: newOrder.expiresAt,
          counterNumber: clampString(newOrder.counterNumber, 40, 'Counter 1'),
          paymentMethod: normalizePaymentMethod(newOrder.paymentMethod),
          simulatedRefund: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        };
        if (newOrder.specialInstructions) {
          firestorePayload.specialInstructions = clampString(newOrder.specialInstructions, 200);
        }
        setDoc(orderRef, firestorePayload).catch((error) => {
          try {
            handleFirestoreError(error, OperationType.CREATE, `orders/${safeOrderId}`);
          } catch (e) {
            console.error(e);
          }
        });
      }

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

  // Reset canteen data
  const resetDemoData = useCallback(() => {
    setOrders(INITIAL_ORDERS);
    saveOrders(INITIAL_ORDERS);
    broadcastOrders(INITIAL_ORDERS);
    setCurrentStudent(SAMPLE_STUDENT);
    setCart([]);
    setActiveOrderId(null);
    addNotification({
      orderId: 'reset',
      orderNumber: 'SYS-01',
      pickupCode: 'QTQ',
      title: 'Canteen Data Refreshed',
      message: 'Initial 10 campus menu items and counter orders synced for service.',
      type: 'info',
    });
  }, [saveOrders, broadcastOrders, addNotification]);

  const activeOrder = useMemo(
    () => (activeOrderId ? orders.find((o) => o.id === activeOrderId) || null : null),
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
        firebaseUser,
        isAuthReady,
        authLoading,
        authError,
        clearAuthError,
        signInWithGoogle,
        signInStudent,
        signOutStudent,
        currentStaff,
        signInStaff,
        signOutStaff,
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
