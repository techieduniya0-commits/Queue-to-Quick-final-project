/**
 * Menu data and initial sample fixtures for Queue to Quick
 * Saptagiri NPS University Canteen
 */
import { MenuItem, StudentProfile, Order } from '../types/index.ts';

export const UNIVERSITY_NAME = 'Saptagiri NPS University';
export const APP_TITLE = 'Queue to Quick';
export const CANTEEN_LOCATION = 'Central Campus Canteen · Food Court Block C';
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
export interface FoodColorTheme {
  buttonGradient: string;
  buttonGlow: string;
  imageBgGlow: string;
  accentPill: string;
  stepperContainer: string;
  stepperBtn: string;
  stepperText: string;
  priceColor: string;
  cardBorderHover: string;
  badgeGlow: string;
}

export const FOOD_THEMES: Record<string, FoodColorTheme> = {
  'item-1': {
    // Rice: Oriental cobalt-sapphire blue & fresh jade scallions
    buttonGradient: 'bg-gradient-to-r from-blue-700 via-indigo-600 to-sky-600',
    buttonGlow: 'shadow-lg shadow-blue-500/40 hover:shadow-blue-500/60 ring-1 ring-blue-300/40',
    imageBgGlow: 'bg-gradient-to-br from-blue-50/90 via-sky-50/50 to-indigo-50/40',
    accentPill: 'bg-blue-600/80 text-white',
    stepperContainer: 'bg-blue-50/90 border-blue-200',
    stepperBtn: 'bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:from-blue-800 hover:to-indigo-700',
    stepperText: 'text-blue-900',
    priceColor: 'text-blue-700',
    cardBorderHover: 'group-hover:border-blue-400/50',
    badgeGlow: 'shadow-blue-500/20',
  },
  'item-2': {
    // Masala Dosa: Roasted crisp gold & banana leaf emerald
    buttonGradient: 'bg-gradient-to-r from-amber-600 via-yellow-600 to-orange-600',
    buttonGlow: 'shadow-lg shadow-amber-500/45 hover:shadow-amber-500/65 ring-1 ring-amber-300/40',
    imageBgGlow: 'bg-gradient-to-br from-amber-50/90 via-yellow-50/50 to-emerald-50/40',
    accentPill: 'bg-amber-600/80 text-white',
    stepperContainer: 'bg-amber-50/90 border-amber-200',
    stepperBtn: 'bg-gradient-to-r from-amber-600 to-orange-600 text-white hover:from-amber-700 hover:to-orange-700',
    stepperText: 'text-amber-900',
    priceColor: 'text-amber-700',
    cardBorderHover: 'group-hover:border-amber-400/50',
    badgeGlow: 'shadow-amber-500/20',
  },
  'item-3': {
    // Burger: Toasted brioche golden-amber & melted cheddar yellow
    buttonGradient: 'bg-gradient-to-r from-amber-600 via-orange-500 to-yellow-500',
    buttonGlow: 'shadow-lg shadow-orange-500/50 hover:shadow-orange-500/70 ring-1 ring-amber-200/50',
    imageBgGlow: 'bg-gradient-to-br from-amber-100/70 via-orange-50/50 to-yellow-50/50',
    accentPill: 'bg-orange-600/80 text-white',
    stepperContainer: 'bg-orange-50/90 border-orange-200',
    stepperBtn: 'bg-gradient-to-r from-orange-600 to-amber-500 text-white hover:from-orange-700 hover:to-amber-600',
    stepperText: 'text-orange-900',
    priceColor: 'text-orange-700',
    cardBorderHover: 'group-hover:border-orange-400/50',
    badgeGlow: 'shadow-orange-500/20',
  },
  'item-4': {
    // Veg Biryani: Spicy royal saffron orange & warm terracotta amber
    buttonGradient: 'bg-gradient-to-r from-orange-600 via-amber-600 to-red-600',
    buttonGlow: 'shadow-lg shadow-orange-600/50 hover:shadow-orange-600/70 ring-1 ring-orange-300/50',
    imageBgGlow: 'bg-gradient-to-br from-orange-50/90 via-amber-50/60 to-red-50/40',
    accentPill: 'bg-orange-600/80 text-white',
    stepperContainer: 'bg-orange-50/90 border-orange-200',
    stepperBtn: 'bg-gradient-to-r from-orange-600 to-red-600 text-white hover:from-orange-700 hover:to-red-700',
    stepperText: 'text-orange-900',
    priceColor: 'text-orange-700',
    cardBorderHover: 'group-hover:border-orange-400/50',
    badgeGlow: 'shadow-orange-600/20',
  },
  'item-5': {
    // Idli: Warm terracotta orange plate & golden sambar
    buttonGradient: 'bg-gradient-to-r from-[#C2410C] via-[#EA580C] to-[#B45309]',
    buttonGlow: 'shadow-lg shadow-orange-700/50 hover:shadow-orange-700/70 ring-1 ring-orange-300/40',
    imageBgGlow: 'bg-gradient-to-br from-orange-50/90 via-stone-50/60 to-amber-50/50',
    accentPill: 'bg-[#C2410C]/80 text-white',
    stepperContainer: 'bg-orange-50/90 border-orange-300',
    stepperBtn: 'bg-gradient-to-r from-[#C2410C] to-[#B45309] text-white hover:from-[#9A3412] hover:to-[#92400E]',
    stepperText: 'text-orange-950',
    priceColor: 'text-orange-800',
    cardBorderHover: 'group-hover:border-orange-500/50',
    badgeGlow: 'shadow-orange-700/20',
  },
  'item-6': {
    // Sandwich: Fresh crisp emerald salad green & toasted bread
    buttonGradient: 'bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600',
    buttonGlow: 'shadow-lg shadow-emerald-500/40 hover:shadow-emerald-500/60 ring-1 ring-emerald-300/30',
    imageBgGlow: 'bg-gradient-to-br from-emerald-50/90 via-green-50/50 to-lime-50/40',
    accentPill: 'bg-emerald-600/80 text-white',
    stepperContainer: 'bg-emerald-50/90 border-emerald-200',
    stepperBtn: 'bg-gradient-to-r from-emerald-600 to-green-600 text-white hover:from-emerald-700 hover:to-green-700',
    stepperText: 'text-emerald-900',
    priceColor: 'text-emerald-700',
    cardBorderHover: 'group-hover:border-emerald-400/50',
    badgeGlow: 'shadow-emerald-500/20',
  },
  'item-7': {
    // Samosa: Crispy kawaii golden yellow & blistered crust amber
    buttonGradient: 'bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500',
    buttonGlow: 'shadow-lg shadow-amber-500/50 hover:shadow-amber-500/70 ring-1 ring-yellow-200/50',
    imageBgGlow: 'bg-gradient-to-br from-amber-100/80 via-yellow-50/60 to-orange-50/40',
    accentPill: 'bg-amber-600/80 text-white',
    stepperContainer: 'bg-amber-50/90 border-amber-200',
    stepperBtn: 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-600 hover:to-orange-600',
    stepperText: 'text-amber-950',
    priceColor: 'text-amber-800',
    cardBorderHover: 'group-hover:border-amber-400/50',
    badgeGlow: 'shadow-amber-500/20',
  },
  'item-8': {
    // Noodles: Golden wok noodle yellow & chopsticks amber
    buttonGradient: 'bg-gradient-to-r from-yellow-600 via-amber-500 to-orange-500',
    buttonGlow: 'shadow-lg shadow-yellow-500/45 hover:shadow-yellow-500/65 ring-1 ring-yellow-200/40',
    imageBgGlow: 'bg-gradient-to-br from-yellow-50/90 via-amber-50/60 to-orange-50/40',
    accentPill: 'bg-yellow-600/80 text-white',
    stepperContainer: 'bg-yellow-50/90 border-yellow-200',
    stepperBtn: 'bg-gradient-to-r from-yellow-600 to-amber-500 text-white hover:from-yellow-700 hover:to-amber-600',
    stepperText: 'text-yellow-950',
    priceColor: 'text-yellow-800',
    cardBorderHover: 'group-hover:border-yellow-400/50',
    badgeGlow: 'shadow-yellow-500/20',
  },
  'item-9': {
    // Tea: Spiced masala cutting chai caramel & cinnamon amber
    buttonGradient: 'bg-gradient-to-r from-[#92400E] via-[#B45309] to-[#78350F]',
    buttonGlow: 'shadow-lg shadow-amber-800/40 hover:shadow-amber-800/60 ring-1 ring-amber-300/30',
    imageBgGlow: 'bg-gradient-to-br from-amber-100/70 via-stone-50/60 to-orange-50/40',
    accentPill: 'bg-[#92400E]/80 text-white',
    stepperContainer: 'bg-amber-50/90 border-amber-300',
    stepperBtn: 'bg-gradient-to-r from-[#92400E] to-[#78350F] text-white hover:from-[#78350F] hover:to-[#5E2B0C]',
    stepperText: 'text-amber-950',
    priceColor: 'text-amber-900',
    cardBorderHover: 'group-hover:border-amber-600/50',
    badgeGlow: 'shadow-amber-800/20',
  },
  'item-10': {
    // Fresh Juice: Ruby watermelon pink & coral red cooler
    buttonGradient: 'bg-gradient-to-r from-rose-600 via-red-500 to-pink-500',
    buttonGlow: 'shadow-lg shadow-rose-500/45 hover:shadow-rose-500/65 ring-1 ring-rose-300/40',
    imageBgGlow: 'bg-gradient-to-br from-rose-50/90 via-pink-50/60 to-emerald-50/30',
    accentPill: 'bg-rose-600/80 text-white',
    stepperContainer: 'bg-rose-50/90 border-rose-200',
    stepperBtn: 'bg-gradient-to-r from-rose-600 to-red-500 text-white hover:from-rose-700 hover:to-red-600',
    stepperText: 'text-rose-900',
    priceColor: 'text-rose-700',
    cardBorderHover: 'group-hover:border-rose-400/50',
    badgeGlow: 'shadow-rose-500/20',
  },
};

export const getFoodTheme = (itemId: string): FoodColorTheme => {
  return (
    FOOD_THEMES[itemId] || {
      buttonGradient: 'bg-gradient-to-r from-red-700 via-red-600 to-rose-600',
      buttonGlow: 'shadow-lg shadow-red-500/40 hover:shadow-red-500/60 ring-1 ring-red-300/30',
      imageBgGlow: 'bg-gradient-to-br from-amber-50/60 to-rose-50/40',
      accentPill: 'bg-red-600/80 text-white',
      stepperContainer: 'bg-rose-50/90 border-red-200',
      stepperBtn: 'bg-gradient-to-r from-red-700 to-rose-600 text-white',
      stepperText: 'text-red-900',
      priceColor: 'text-red-700',
      cardBorderHover: 'group-hover:border-red-400/50',
      badgeGlow: 'shadow-red-500/20',
    }
  );
};

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'item-1',
    name: 'Rice',
    price: 60,
    category: 'Meals',
    image: '/assets/aistudio/rice_1cd53d4d_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 5,
    description: 'Steaming hot basmati rice served in a classic bowl with fresh herbs and aromatic dal tadka.',
    calories: 340,
  },
  {
    id: 'item-2',
    name: 'Masala Dosa',
    price: 50,
    category: 'Meals',
    image: '/assets/aistudio/masala_dosa_48fb62a0_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 7,
    description: 'Crisp golden crepe on banana leaf stuffed with spiced potato masala, coconut chutney, and hot sambar.',
    calories: 285,
  },
  {
    id: 'item-3',
    name: 'Burger',
    price: 80,
    category: 'Snacks',
    image: '/assets/aistudio/burger_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 8,
    description: 'Crispy veggie patty with golden melted cheddar, lettuce, tomatoes, and house mayo on a toasted sesame bun.',
    calories: 420,
  },
  {
    id: 'item-4',
    name: 'Veg Biryani',
    price: 90,
    category: 'Meals',
    image: '/assets/aistudio/veg_briyani_centered_c6f78914_cutout.png',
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
    image: '/assets/aistudio/idli-sticker-2_315a56e2_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 4,
    description: 'Trio of fluffy steamed rice cakes served hot on an earthen platter with South Indian sambar and coconut chutney.',
    calories: 160,
  },
  {
    id: 'item-6',
    name: 'Sandwich',
    price: 55,
    category: 'Snacks',
    image: '/assets/aistudio/sandwich_877fc456_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 6,
    description: 'Toasted club sandwich with crisp green lettuce, sliced tomatoes, cucumbers, and melted cheddar.',
    calories: 260,
  },
  {
    id: 'item-7',
    name: 'Samosa',
    price: 20,
    category: 'Snacks',
    image: '/assets/aistudio/samosa_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 2,
    description: 'Crispy golden fried triangular pockets filled with savory spiced potatoes, served with tangy tamarind dip.',
    calories: 190,
  },
  {
    id: 'item-8',
    name: 'Noodles',
    price: 70,
    category: 'Meals',
    image: '/assets/aistudio/noodles_5c3d1e2e_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 8,
    description: 'Wok-tossed savory vegetable hakka noodles with shredded cabbage, carrots, scallions, and chopsticks.',
    calories: 380,
  },
  {
    id: 'item-9',
    name: 'Tea',
    price: 15,
    category: 'Drinks',
    image: '/assets/aistudio/tea_92ecb52f_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 3,
    description: 'Steaming hot Indian cutting chai brewed with freshly crushed cardamom, ginger, cloves, and whole milk.',
    calories: 85,
  },
  {
    id: 'item-10',
    name: 'Fresh Juice',
    price: 30,
    category: 'Drinks',
    image: '/assets/aistudio/juice_2ad47cf9_cutout.png',
    available: true,
    isVeg: true,
    prepTimeMinutes: 4,
    description: 'Chilled iced ruby watermelon cooler with fresh mint sprig, lime wedge, and crushed ice.',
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

export interface StaffProfileData {
  staffId: string;
  name: string;
  role: string;
  counter: string;
  shift: string;
}

export const SAMPLE_STAFF: StaffProfileData[] = [
  {
    staffId: 'SNPSU-KTC-01',
    name: 'Chef Ramesh Kumar',
    role: 'Head Kitchen Chef',
    counter: 'Master Kitchen (All Stations)',
    shift: 'Morning & Afternoon Shift',
  },
  {
    staffId: 'SNPSU-CTR-01',
    name: 'Priya Sundaram',
    role: 'Counter 1 Supervisor',
    counter: 'Counter 1 (Meals & Dosa)',
    shift: 'Full Day Shift',
  },
  {
    staffId: 'SNPSU-CTR-02',
    name: 'Manoj Hegde',
    role: 'Counter 2 Supervisor',
    counter: 'Counter 2 (Fast Food & Drinks)',
    shift: 'Afternoon & Evening Shift',
  },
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
        image: '/assets/aistudio/masala_dosa_48fb62a0.jpeg',
      },
      {
        menuItemId: 'item-9',
        name: 'Tea',
        price: 15,
        quantity: 1,
        image: '/assets/aistudio/tea_92ecb52f.jpeg',
      },
    ],
    subtotal: 65,
    tax: 0,
    total: 65,
    status: 'Ready for pickup',
    createdAt: Date.now() - 6 * 60 * 1000,
    expiresAt: Date.now() + 9 * 60 * 1000,
    counterNumber: 'Counter 1',
    paymentMethod: 'UPI',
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
        image: '/assets/aistudio/veg_briyani_centered_c6f78914.jpeg',
      },
      {
        menuItemId: 'item-10',
        name: 'Fresh Juice',
        price: 30,
        quantity: 1,
        image: '/assets/aistudio/juice_2ad47cf9.jpeg',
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
        image: '/assets/aistudio/burger_cutout.png',
      },
      {
        menuItemId: 'item-7',
        name: 'Samosa',
        price: 20,
        quantity: 2,
        image: '/assets/aistudio/samosa_cutout.png',
      },
    ],
    subtotal: 120,
    tax: 0,
    total: 120,
    status: 'Paid',
    createdAt: Date.now() - 1 * 60 * 1000,
    expiresAt: Date.now() + 14 * 60 * 1000,
    counterNumber: 'Counter 2',
    paymentMethod: 'UPI',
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
        image: '/assets/aistudio/idli-sticker-2_315a56e2_cutout.png',
      },
      {
        menuItemId: 'item-9',
        name: 'Tea',
        price: 15,
        quantity: 1,
        image: '/assets/aistudio/tea_92ecb52f_cutout.png',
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
    paymentMethod: 'UPI',
    simulatedRefund: false,
  },
];
