/**
 * Menu data and initial sample fixtures for Queue to Quick
 * Saptagiri NPS University Canteen
 */
import { MenuItem, StudentProfile, Order } from '../types/index.ts';

export const UNIVERSITY_NAME = 'Saptagiri NPS University';
export const APP_TITLE = 'Queue to Quick';
export const CANTEEN_LOCATION = 'Central Campus Canteen · Food Court Block B';
export const CANTEEN_LOGO_PATH = '/assets/aistudio/WhatsApp_Image_2026-11-07_at_16.47.37_adcabf28.jpeg';

export const DEFAULT_RECEIPT_VALIDITY_MINUTES = 15;

/**
 * Exactly the 10 sample menu items and prices in Indian Rupees (₹)
 * As required by the specification:
 * 1. Rice — ₹60
 * 2. Masala Dosa — ₹50
 * 3. Burger — ₹80
 * 4. Veg Biryani — ₹90
 * 5. Idli — ₹35
 * 6. Sandwich — ₹55
 * 7. Samosa — ₹20
 * 8. Noodles — ₹70
 * 9. Tea — ₹15
 * 10. Fresh Juice — ₹30
 */
export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-1',
    name: 'Rice',
    price: 60,
    category: 'Meals',
    image: '/src/assets/images/canteen_steamed_rice_1794205382959.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 5,
    description: 'Steaming hot basmati rice served with aromatic homestyle yellow dal tadka and fresh herbs.',
    calories: 340,
  },
  {
    id: 'item-2',
    name: 'Masala Dosa',
    price: 50,
    category: 'Meals',
    image: '/src/assets/images/canteen_masala_dosa_1794205357278.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 7,
    description: 'Crisp golden crepe stuffed with spiced potato masala, served with fresh coconut chutney and hot sambar.',
    calories: 285,
  },
  {
    id: 'item-3',
    name: 'Burger',
    price: 80,
    category: 'Snacks',
    image: '/src/assets/images/canteen_burger_canteen_1794205358456.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 8,
    description: 'Crispy vegetable patty topped with melted cheddar, crisp lettuce, ripe tomatoes, and house mayo on a toasted sesame bun.',
    calories: 420,
  },
  {
    id: 'item-4',
    name: 'Veg Biryani',
    price: 90,
    category: 'Meals',
    image: '/src/assets/images/canteen_veg_biryani_1794205358708.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 6,
    description: 'Fragrant dum cooked long-grain basmati rice layered with garden vegetables, caramelized onions, and mint raita.',
    calories: 480,
  },
  {
    id: 'item-5',
    name: 'Idli',
    price: 35,
    category: 'Meals',
    image: '/src/assets/images/canteen_steamed_idli_1794205358748.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 4,
    description: 'Trio of ultra-soft steamed rice and lentil cakes served hot with South Indian sambar and coconut chutney.',
    calories: 160,
  },
  {
    id: 'item-6',
    name: 'Sandwich',
    price: 55,
    category: 'Snacks',
    image: '/src/assets/images/canteen_grilled_sandwich_1794205383713.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 6,
    description: 'Toasted multi-grain bread layered with spicy mint-coriander chutney, fresh vegetables, and melted cheese.',
    calories: 260,
  },
  {
    id: 'item-7',
    name: 'Samosa',
    price: 20,
    category: 'Snacks',
    image: '/src/assets/images/canteen_crispy_samosa_1794205358743.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 2,
    description: 'Crisp golden pastry pocket stuffed with savory spiced potatoes and sweet green peas, served with tangy tamarind dip.',
    calories: 190,
  },
  {
    id: 'item-8',
    name: 'Noodles',
    price: 70,
    category: 'Meals',
    image: '/src/assets/images/canteen_hakka_noodles_1794205385412.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 8,
    description: 'Wok-tossed spicy vegetable hakka noodles with crisp shredded cabbage, carrots, bell peppers, and scallions.',
    calories: 380,
  },
  {
    id: 'item-9',
    name: 'Tea',
    price: 15,
    category: 'Drinks',
    image: '/src/assets/images/canteen_masala_tea_1794205384705.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 3,
    description: 'Steaming hot Indian masala chai brewed with freshly crushed cardamom, ginger, cloves, and whole milk.',
    calories: 85,
  },
  {
    id: 'item-10',
    name: 'Fresh Juice',
    price: 30,
    category: 'Drinks',
    image: '/src/assets/images/canteen_fresh_juice_1794205386665.jpg',
    available: true,
    isVeg: true,
    prepTimeMinutes: 4,
    description: 'Chilled freshly pressed seasonal citrus juice packed with natural vitamins and served with crushed ice and mint.',
    calories: 110,
  },
];

export const SAMPLE_STUDENT: StudentProfile = {
  name: 'Aditya Sharma',
  srn: 'SNPSU2024CS089',
  department: 'B.Tech Computer Science & Engineering (Sem IV)',
  email: 'aditya.sharma@saptagiri.edu.in',
  phone: '+91 98765 43210',
  campusCardBalance: 450,
  hostelBlock: 'Block B - Nilgiri Hostel, Room 314',
};

export const SAMPLE_BARCODES = [
  { srn: 'SNPSU2024CS089', name: 'Aditya Sharma', dept: 'CSE' },
  { srn: 'SNPSU2024EC042', name: 'Pooja Hegde', dept: 'ECE' },
  { srn: 'SNPSU2024ME015', name: 'Rohan Deshmukh', dept: 'Mechanical' },
  { srn: 'SNPSU2024BT102', name: 'Ananya Reddy', dept: 'Biotech' },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-initial-1',
    orderNumber: 'QTQ-4102',
    pickupCode: 'A-12',
    studentName: 'Pooja Hegde',
    srn: 'SNPSU2024EC042',
    department: 'Electronics & Communication',
    items: [
      {
        menuItemId: 'item-2',
        name: 'Masala Dosa',
        price: 50,
        quantity: 1,
        image: '/src/assets/images/canteen_masala_dosa_1794205357278.jpg',
      },
      {
        menuItemId: 'item-9',
        name: 'Tea',
        price: 15,
        quantity: 1,
        image: '/src/assets/images/canteen_masala_tea_1794205384705.jpg',
      },
    ],
    subtotal: 65,
    tax: 0,
    total: 65,
    status: 'Ready for pickup',
    createdAt: Date.now() - 6 * 60 * 1000,
    expiresAt: Date.now() + 9 * 60 * 1000,
    counterNumber: 'Counter 1',
    paymentMethod: 'UPI Demo',
    simulatedRefund: false,
    specialInstructions: 'Extra coconut chutney please',
  },
  {
    id: 'ord-initial-2',
    orderNumber: 'QTQ-4103',
    pickupCode: 'B-07',
    studentName: 'Rohan Deshmukh',
    srn: 'SNPSU2024ME015',
    department: 'Mechanical Engineering',
    items: [
      {
        menuItemId: 'item-4',
        name: 'Veg Biryani',
        price: 90,
        quantity: 1,
        image: '/src/assets/images/canteen_veg_biryani_1794205358708.jpg',
      },
      {
        menuItemId: 'item-10',
        name: 'Fresh Juice',
        price: 30,
        quantity: 1,
        image: '/src/assets/images/canteen_fresh_juice_1794205386665.jpg',
      },
    ],
    subtotal: 120,
    tax: 0,
    total: 120,
    status: 'Preparing',
    createdAt: Date.now() - 3 * 60 * 1000,
    expiresAt: Date.now() + 12 * 60 * 1000,
    counterNumber: 'Counter 2',
    paymentMethod: 'Campus Card',
    simulatedRefund: false,
  },
  {
    id: 'ord-initial-3',
    orderNumber: 'QTQ-4104',
    pickupCode: 'C-24',
    studentName: 'Aditya Sharma',
    srn: 'SNPSU2024CS089',
    department: 'Computer Science',
    items: [
      {
        menuItemId: 'item-3',
        name: 'Burger',
        price: 80,
        quantity: 1,
        image: '/src/assets/images/canteen_burger_canteen_1794205358456.jpg',
      },
      {
        menuItemId: 'item-7',
        name: 'Samosa',
        price: 20,
        quantity: 2,
        image: '/src/assets/images/canteen_crispy_samosa_1794205358743.jpg',
      },
    ],
    subtotal: 120,
    tax: 0,
    total: 120,
    status: 'Paid',
    createdAt: Date.now() - 1 * 60 * 1000,
    expiresAt: Date.now() + 14 * 60 * 1000,
    counterNumber: 'Counter 2',
    paymentMethod: 'UPI Demo',
    simulatedRefund: false,
  },
  {
    id: 'ord-history-1',
    orderNumber: 'QTQ-4089',
    pickupCode: 'A-05',
    studentName: 'Aditya Sharma',
    srn: 'SNPSU2024CS089',
    department: 'Computer Science',
    items: [
      {
        menuItemId: 'item-5',
        name: 'Idli',
        price: 35,
        quantity: 2,
        image: '/src/assets/images/canteen_steamed_idli_1794205358748.jpg',
      },
      {
        menuItemId: 'item-9',
        name: 'Tea',
        price: 15,
        quantity: 1,
        image: '/src/assets/images/canteen_masala_tea_1794205384705.jpg',
      },
    ],
    subtotal: 85,
    tax: 0,
    total: 85,
    status: 'Collected',
    createdAt: Date.now() - 2 * 60 * 60 * 1000,
    expiresAt: Date.now() - (2 * 60 * 60 * 1000 - 15 * 60 * 1000),
    collectedAt: Date.now() - (2 * 60 * 60 * 1000 - 8 * 60 * 1000),
    counterNumber: 'Counter 1',
    paymentMethod: 'UPI Demo',
    simulatedRefund: false,
  },
];
