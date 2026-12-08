import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  MapPin,
  Clock,
  Star,
  Plus,
  Minus,
  X,
  ChevronRight,
  ChevronLeft,
  SlidersHorizontal,
  ShieldCheck,
  Truck,
  Zap,
  Tag,
  Check,
  CheckCircle2,
  Package,
  Home,
  LayoutGrid,
  ClipboardList,
  Settings,
  Lock,
  Trash2,
  Edit3,
  MessageCircle,
  CreditCard,
  Smartphone,
  Banknote,
  QrCode,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Sparkles,
  TrendingUp,
  AlertCircle,
  Phone,
  Mail,
  Instagram,
  Store,
  Flame,
  Award,
  ShoppingBag,
  LogOut,
  Filter,
  IndianRupee,
  Utensils,
  BookOpen,
  Shirt,
  ShoppingBasket,
} from 'lucide-react';

// --- Safe localStorage helpers ---
const storageGet = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

const storageSet = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or sandbox restrictions
  }
};

// --- Constants & Seed Data ---
const WHATSAPP_NUMBER = '919113100865';
const FREE_DELIVERY_THRESHOLD = 199;
const DELIVERY_FEE = 25;

const CATEGORIES = [
  {
    id: 'groceries',
    name: 'Fresh Groceries & Veggies',
    shortName: 'Groceries',
    emoji: '🥬',
    gradient: 'from-emerald-500 to-green-600',
    bgSoft: 'bg-emerald-50',
    borderSoft: 'border-emerald-200',
    textAccent: 'text-emerald-700',
  },
  {
    id: 'hot-food',
    name: 'Hot Food (Biryani, Momos & Snacks)',
    shortName: 'Hot Food',
    emoji: '🍛',
    gradient: 'from-orange-500 to-red-500',
    bgSoft: 'bg-orange-50',
    borderSoft: 'border-orange-200',
    textAccent: 'text-orange-700',
  },
  {
    id: 'stationery',
    name: 'Stationery & Study Supplies',
    shortName: 'Stationery',
    emoji: '📚',
    gradient: 'from-blue-500 to-indigo-600',
    bgSoft: 'bg-blue-50',
    borderSoft: 'border-blue-200',
    textAccent: 'text-blue-700',
  },
  {
    id: 'daily-needs',
    name: 'Daily Needs & Household',
    shortName: 'Daily Needs',
    emoji: '🧴',
    gradient: 'from-teal-500 to-cyan-600',
    bgSoft: 'bg-teal-50',
    borderSoft: 'border-teal-200',
    textAccent: 'text-teal-700',
  },
  {
    id: 'personal-care',
    name: 'Personal Care & Beauty',
    shortName: 'Personal Care',
    emoji: '✨',
    gradient: 'from-pink-500 to-rose-500',
    bgSoft: 'bg-pink-50',
    borderSoft: 'border-pink-200',
    textAccent: 'text-pink-700',
  },
  {
    id: 'apparel-local',
    name: 'Apparel & Local Specials',
    shortName: 'Local Specials',
    emoji: '🛍️',
    gradient: 'from-amber-500 to-orange-600',
    bgSoft: 'bg-amber-50',
    borderSoft: 'border-amber-200',
    textAccent: 'text-amber-700',
  },
];

const HERO_SLIDES = [
  {
    id: 'slide-1',
    badge: '⚡ 30–45 MIN DELIVERY IN NIRSA',
    title: "Nirsa's 1st Online Market — Groceries & Daily Needs in 30–45 Mins",
    subtitle: 'Fresh veggies, Atta, Dairy & household essentials delivered straight to your doorstep in PIN 828205.',
    cta: 'Shop Groceries',
    categoryId: 'groceries',
    bgGradient: 'from-emerald-700 via-green-600 to-emerald-500',
    accentBg: 'bg-yellow-400 text-gray-900',
    emojis: ['🥬', '🍅', '🥛', '🌾'],
    offerTag: 'Use NIRSA10 for 10% OFF',
  },
  {
    id: 'slide-2',
    badge: '🔥 PIPING HOT & FRESH',
    title: 'Hot & Fresh Biryani, Momos & Snacks Delivered Home',
    subtitle: 'Kolkata-style Dum Biryani, spicy Momos, Paneer Rolls & evening snacks — hot from Nirsa kitchens.',
    cta: 'Order Hot Food',
    categoryId: 'hot-food',
    bgGradient: 'from-orange-600 via-red-500 to-amber-500',
    accentBg: 'bg-yellow-300 text-gray-900',
    emojis: ['🍛', '🥟', '🌯', '🍜'],
    offerTag: 'Flat ₹50 OFF with FIRST50',
  },
  {
    id: 'slide-3',
    badge: '🎓 STUDENT & OFFICE SPECIALS',
    title: 'Stationery & Study Essentials at Local Market Prices',
    subtitle: 'Notebooks, gel pens, geometry boxes & A4 bundles — no need to step out during exam prep!',
    cta: 'Browse Stationery',
    categoryId: 'stationery',
    bgGradient: 'from-indigo-700 via-blue-600 to-emerald-600',
    accentBg: 'bg-yellow-400 text-gray-900',
    emojis: ['📓', '🖊️', '📐', '📄'],
    offerTag: 'Free Delivery above ₹199',
  },
];

const INITIAL_PRODUCTS = [
  // 1. Fresh Groceries & Veggies (6)
  {
    id: 'p1',
    name: 'Farm Fresh Hybrid Tomatoes',
    category: 'groceries',
    price: 24,
    mrp: 35,
    unit: '500g',
    rating: 4.6,
    reviewsCount: 84,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: true,
    isBestseller: true,
    emoji: '🍅',
    accent: 'from-red-100 to-orange-50',
    description: 'Handpicked ripe red tomatoes sourced fresh every morning from local Nirsa mandi farmers. Firm, juicy, and ideal for curries, salads, and chutneys.',
    reviews: [
      { user: 'Ritu Sharma', area: 'Vidyasagar Colony', rating: 5, text: 'Super fresh tomatoes, delivered in 30 mins!' },
      { user: 'Amit Verma', area: 'Nirsa Market', rating: 4, text: 'Good quality and cheaper than local cart.' },
    ],
  },
  {
    id: 'p2',
    name: 'Fresh Red Onions (Nashik)',
    category: 'groceries',
    price: 38,
    mrp: 50,
    unit: '1 kg',
    rating: 4.5,
    reviewsCount: 112,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: true,
    emoji: '🧅',
    accent: 'from-purple-100 to-rose-50',
    description: 'Crisp, medium-sized red onions with rich pungency and long shelf life. Cleaned and packed hygienically for your daily kitchen needs.',
    reviews: [
      { user: 'Sunita Devi', area: 'Cinema Hall More', rating: 5, text: 'Dry, clean onions with zero spoilage.' },
    ],
  },
  {
    id: 'p3',
    name: 'Amul Taaza Toned Milk',
    category: 'groceries',
    price: 28,
    mrp: 30,
    unit: '500 ml',
    rating: 4.8,
    reviewsCount: 210,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: true,
    emoji: '🥛',
    accent: 'from-sky-100 to-blue-50',
    description: 'Fresh pasteurized toned milk with 3% fat. Delivered chilled straight from cold storage to your doorstep in Nirsa.',
    reviews: [
      { user: 'Prakash Mandal', area: 'Mugma', rating: 5, text: 'Always chilled and fresh date.' },
    ],
  },
  {
    id: 'p4',
    name: 'Aashirvaad Shudh Chakki Atta',
    category: 'groceries',
    price: 245,
    mrp: 280,
    unit: '5 kg',
    rating: 4.7,
    reviewsCount: 145,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: true,
    isBestseller: false,
    emoji: '🌾',
    accent: 'from-amber-100 to-yellow-50',
    description: '100% whole wheat atta made from choicest MP grains. Keeps rotis soft and fluffy for hours.',
    reviews: [
      { user: 'Meena Singh', area: 'Dhanbad Road', rating: 5, text: 'Best price in Nirsa and heavy bag delivered right to 2nd floor!' },
    ],
  },
  {
    id: 'p5',
    name: 'India Gate Classic Basmati Rice',
    category: 'groceries',
    price: 115,
    mrp: 140,
    unit: '1 kg',
    rating: 4.6,
    reviewsCount: 68,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🍚',
    accent: 'from-yellow-100 to-amber-50',
    description: 'Aged extra-long grain aromatic basmati rice, perfect for pulao, biryani, and special family dinners.',
    reviews: [
      { user: 'Deepak Roy', area: 'Vidyasagar Colony', rating: 5, text: 'Great aroma and fluffy grains.' },
    ],
  },
  {
    id: 'p6',
    name: 'Fresh Coriander & Green Chilli Combo',
    category: 'groceries',
    price: 18,
    mrp: 25,
    unit: '250g',
    rating: 4.5,
    reviewsCount: 53,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🌶️',
    accent: 'from-green-100 to-emerald-50',
    description: 'Aromatic fresh dhaniya leaves paired with spicy green chillies — washed, sorted, and packed fresh.',
    reviews: [
      { user: 'Kavita Kumari', area: 'Nirsa Market', rating: 5, text: 'Very fresh green leaves!' },
    ],
  },

  // 2. Hot Food (Biryani, Momos & Snacks) (6)
  {
    id: 'p7',
    name: 'Kolkata Style Chicken Dum Biryani',
    category: 'hot-food',
    price: 149,
    mrp: 180,
    unit: '1 Full Plate',
    rating: 4.8,
    reviewsCount: 312,
    isFood: true,
    isVeg: false,
    inStock: true,
    isFlashDeal: true,
    isBestseller: true,
    emoji: '🍛',
    accent: 'from-orange-100 to-amber-50',
    description: 'Slow-cooked fragrant basmati rice layered with juicy spiced chicken, signature golden aloo, boiled egg, and served hot with raita.',
    reviews: [
      { user: 'Rahul Chatterjee', area: 'Vidyasagar Colony', rating: 5, text: 'Authentic Kolkata taste! Arrived piping hot in 35 mins.' },
      { user: 'Saurav Das', area: 'Cinema Hall More', rating: 5, text: 'Best biryani in Nirsa, generous portion.' },
    ],
  },
  {
    id: 'p8',
    name: 'Steamed Veg Momos + Red Chutney',
    category: 'hot-food',
    price: 60,
    mrp: 80,
    unit: '8 Pcs / 1 Plate',
    rating: 4.7,
    reviewsCount: 198,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: true,
    isBestseller: true,
    emoji: '🥟',
    accent: 'from-yellow-100 to-orange-50',
    description: 'Soft thin-wrapped dumplings stuffed with finely chopped cabbage, carrot, onion, and ginger, served with fiery momo chutney and mayonnaise.',
    reviews: [
      { user: 'Anjali Kumari', area: 'Nirsa Market', rating: 5, text: 'Chutney is amazing and momos are super soft!' },
    ],
  },
  {
    id: 'p9',
    name: 'Crispy Fried Chicken Momos',
    category: 'hot-food',
    price: 85,
    mrp: 110,
    unit: '8 Pcs / 1 Plate',
    rating: 4.6,
    reviewsCount: 134,
    isFood: true,
    isVeg: false,
    inStock: true,
    isFlashDeal: false,
    isBestseller: true,
    emoji: '🍗',
    accent: 'from-red-100 to-amber-50',
    description: 'Golden-fried crunchy chicken momos tossed with chaat masala, served hot with spicy garlic chutney.',
    reviews: [
      { user: 'Vicky Kumar', area: 'Mugma', rating: 5, text: 'Crunchy outside, juicy inside!' },
    ],
  },
  {
    id: 'p10',
    name: 'Smoky Paneer Tikka Kathi Roll',
    category: 'hot-food',
    price: 75,
    mrp: 95,
    unit: '1 Jumbo Roll',
    rating: 4.5,
    reviewsCount: 91,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🌯',
    accent: 'from-amber-100 to-orange-50',
    description: 'Flaky lachha paratha wrapped around smoky grilled paneer cubes, crunchy onions, green mint chutney, and tangy sauces.',
    reviews: [
      { user: 'Neha Agarwal', area: 'Dhanbad Road', rating: 5, text: 'Filling evening snack, super tasty!' },
    ],
  },
  {
    id: 'p11',
    name: 'Street-Style Veg Hakka Chowmein',
    category: 'hot-food',
    price: 79,
    mrp: 100,
    unit: '1 Full Plate',
    rating: 4.4,
    reviewsCount: 115,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🍜',
    accent: 'from-orange-100 to-yellow-50',
    description: 'Wok-tossed noodles with crisp bell peppers, cabbage, carrots, soy sauce, and chilli vinegar for that classic Nirsa street flavor.',
    reviews: [
      { user: 'Rohan Sinha', area: 'Vidyasagar Colony', rating: 4, text: 'Huge quantity, enough for two!' },
    ],
  },
  {
    id: 'p12',
    name: 'Hot Samosa & Chole Evening Combo',
    category: 'hot-food',
    price: 40,
    mrp: 55,
    unit: '2 Pcs + Chole',
    rating: 4.7,
    reviewsCount: 164,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: true,
    isBestseller: false,
    emoji: ' треугольник'.trim() ? '🥙' : '🥙',
    accent: 'from-yellow-100 to-amber-50',
    description: 'Two crispy, flaky aloo samosas served with hot spiced chana chole, tamarind chutney, and chopped onions.',
    reviews: [
      { user: 'Manoj Tiwari', area: 'Cinema Hall More', rating: 5, text: 'Perfect 5 PM chai partner!' },
    ],
  },

  // 3. Stationery & Study Supplies (5)
  {
    id: 'p13',
    name: 'Classmate Long Notebook Ruled',
    category: 'stationery',
    price: 299,
    mrp: 360,
    unit: 'Pack of 6 (172 Pgs)',
    rating: 4.8,
    reviewsCount: 129,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: true,
    isBestseller: true,
    emoji: '📓',
    accent: 'from-blue-100 to-indigo-50',
    description: 'Bright white, smooth eco-friendly pages with sturdy soft cover binding. Ideal for school, coaching, and college notes.',
    reviews: [
      { user: 'Shreya Sen', area: 'Vidyasagar Colony', rating: 5, text: 'Genuine Classmate bundle at wholesale rate.' },
    ],
  },
  {
    id: 'p14',
    name: 'Reynolds Trimax Gel Pen Set',
    category: 'stationery',
    price: 169,
    mrp: 200,
    unit: 'Pack of 4 (Blue)',
    rating: 4.7,
    reviewsCount: 87,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: true,
    emoji: '🖊️',
    accent: 'from-sky-100 to-cyan-50',
    description: 'Smudge-free waterproof fluid ink technology with 0.5mm precision tip for smooth, effortless exam writing.',
    reviews: [
      { user: 'Arjun Mahto', area: 'Nirsa Market', rating: 5, text: 'Smooth ink flow, delivered before my exam!' },
    ],
  },
  {
    id: 'p15',
    name: 'Camlin Scholar Geometry Box',
    category: 'stationery',
    price: 125,
    mrp: 160,
    unit: '1 Complete Set',
    rating: 4.5,
    reviewsCount: 62,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '📐',
    accent: 'from-indigo-100 to-blue-50',
    description: 'Precision rust-resistant compass, divider, 15cm scale, protractor, set squares, sharpener, and eraser in a durable metal tin.',
    reviews: [
      { user: 'Pooja Kumari', area: 'Dhanbad Road', rating: 5, text: 'Sturdy box and accurate markings.' },
    ],
  },
  {
    id: 'p16',
    name: 'JK Copier A4 Paper Bundle (75 GSM)',
    category: 'stationery',
    price: 265,
    mrp: 320,
    unit: '500 Sheets',
    rating: 4.6,
    reviewsCount: 74,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '📄',
    accent: 'from-slate-100 to-blue-50',
    description: 'High-brightness jam-free A4 sheets ideal for assignments, school projects, and double-sided printing.',
    reviews: [
      { user: 'Subham Gupta', area: 'Mugma', rating: 5, text: 'Saved a trip to the market!' },
    ],
  },
  {
    id: 'p17',
    name: 'Highlighter & Sticky Notes Study Pack',
    category: 'stationery',
    price: 110,
    mrp: 145,
    unit: '5 Highlighters + 2 Pads',
    rating: 4.6,
    reviewsCount: 49,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🖍️',
    accent: 'from-yellow-100 to-lime-50',
    description: 'Neon chisel-tip highlighters paired with vibrant self-stick revision notes for board and competitive exam prep.',
    reviews: [
      { user: 'Nisha Roy', area: 'Vidyasagar Colony', rating: 5, text: 'Super useful for revision.' },
    ],
  },

  // 4. Daily Needs & Household (4)
  {
    id: 'p18',
    name: 'Surf Excel Easy Wash Detergent',
    category: 'daily-needs',
    price: 135,
    mrp: 165,
    unit: '1 kg Pack',
    rating: 4.7,
    reviewsCount: 156,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: true,
    isBestseller: true,
    emoji: '🧺',
    accent: 'from-cyan-100 to-blue-50',
    description: 'Superfine powder that dissolves quickly and removes tough mud, oil, and ink stains effortlessly.',
    reviews: [
      { user: 'Rekha Devi', area: 'Nirsa Market', rating: 5, text: 'Original pack with great discount.' },
    ],
  },
  {
    id: 'p19',
    name: 'Vim Dishwash Gel Lemon Power',
    category: 'daily-needs',
    price: 105,
    mrp: 125,
    unit: '500 ml Bottle',
    rating: 4.6,
    reviewsCount: 104,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🍋',
    accent: 'from-yellow-100 to-green-50',
    description: 'Concentrated lemon dishwash gel that cuts through tough grease while leaving utensils sparkling clean without white residue.',
    reviews: [
      { user: 'Suman Lata', area: 'Cinema Hall More', rating: 5, text: 'One spoon cleans a full sink of dishes.' },
    ],
  },
  {
    id: 'p20',
    name: 'Lizol Disinfectant Floor Cleaner',
    category: 'daily-needs',
    price: 189,
    mrp: 230,
    unit: '1 Litre (Citrus)',
    rating: 4.5,
    reviewsCount: 88,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🧹',
    accent: 'from-teal-100 to-emerald-50',
    description: 'Kills 99.9% germs and removes stubborn floor stains while leaving a refreshing citrus fragrance across your home.',
    reviews: [
      { user: 'Rajesh Kumar', area: 'Dhanbad Road', rating: 4, text: 'Nice fragrance and good savings.' },
    ],
  },
  {
    id: 'p21',
    name: 'Tata Tea Gold Rich Aroma',
    category: 'daily-needs',
    price: 259,
    mrp: 310,
    unit: '500g Pack',
    rating: 4.8,
    reviewsCount: 173,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: true,
    emoji: '🍵',
    accent: 'from-amber-100 to-yellow-50',
    description: 'Rich Assam CTC leaves blended with 15% gently rolled aromatic long leaves for a strong, refreshing morning cup.',
    reviews: [
      { user: 'Bipin Prasad', area: 'Vidyasagar Colony', rating: 5, text: 'Fresh batch, best price in town.' },
    ],
  },

  // 5. Personal Care & Beauty (4)
  {
    id: 'p22',
    name: 'Dove Cream Beauty Bathing Bar',
    category: 'personal-care',
    price: 175,
    mrp: 210,
    unit: 'Pack of 3 (100g each)',
    rating: 4.8,
    reviewsCount: 141,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: true,
    emoji: '🧼',
    accent: 'from-pink-100 to-rose-50',
    description: 'Enriched with 1/4 moisturizing cream and mild cleansers to keep your skin soft, smooth, and hydrated.',
    reviews: [
      { user: 'Priya Mukherjee', area: 'Vidyasagar Colony', rating: 5, text: 'Genuine pack and quick delivery.' },
    ],
  },
  {
    id: 'p23',
    name: 'Himalaya Purifying Neem Face Wash',
    category: 'personal-care',
    price: 165,
    mrp: 215,
    unit: '150 ml Tube',
    rating: 4.6,
    reviewsCount: 122,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: true,
    isBestseller: false,
    emoji: '🌿',
    accent: 'from-emerald-100 to-teal-50',
    description: 'Soap-free herbal formulation with neem and turmeric that gently removes impurities and helps prevent pimples.',
    reviews: [
      { user: 'Komal Singh', area: 'Mugma', rating: 5, text: 'My daily essential, glad it is on Ghar Seva!' },
    ],
  },
  {
    id: 'p24',
    name: 'Parachute 100% Pure Coconut Oil',
    category: 'personal-care',
    price: 129,
    mrp: 155,
    unit: '300 ml Bottle',
    rating: 4.7,
    reviewsCount: 166,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🥥',
    accent: 'from-sky-100 to-indigo-50',
    description: 'Unrefined, 100% pure coconut oil made from sun-dried coconuts for deep hair nourishment and natural shine.',
    reviews: [
      { user: 'Asha Devi', area: 'Nirsa Market', rating: 5, text: 'Sealed original bottle.' },
    ],
  },
  {
    id: 'p25',
    name: 'Colgate MaxFresh Cooling Crystals',
    category: 'personal-care',
    price: 99,
    mrp: 125,
    unit: '150g Tube',
    rating: 4.5,
    reviewsCount: 95,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🪥',
    accent: 'from-rose-100 to-red-50',
    description: 'Spicy Fresh gel toothpaste infused with cooling crystals for intense freshness and long-lasting cavity protection.',
    reviews: [
      { user: 'Sanjay Yadav', area: 'Cinema Hall More', rating: 4, text: 'Good discount over MRP.' },
    ],
  },

  // 6. Apparel & Local Specials (3)
  {
    id: 'p26',
    name: 'Pure Cotton Casual Round-Neck T-Shirt',
    category: 'apparel-local',
    price: 249,
    mrp: 399,
    unit: '1 Pc (Free Size / L)',
    rating: 4.5,
    reviewsCount: 58,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: true,
    isBestseller: false,
    emoji: '👕',
    accent: 'from-emerald-100 to-cyan-50',
    description: 'Breathable 180 GSM combed cotton everyday t-shirt with reinforced neckline. Comfortable for Jharkhand summers and daily wear.',
    reviews: [
      { user: 'Ritesh Kumar', area: 'Dhanbad Road', rating: 5, text: 'Soft cloth, great value for ₹249.' },
    ],
  },
  {
    id: 'p27',
    name: 'Nirsa Special Tilkut & Khaja Sweet Box',
    category: 'apparel-local',
    price: 179,
    mrp: 220,
    unit: '500g Gift Box',
    rating: 4.9,
    reviewsCount: 147,
    isFood: true,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: true,
    emoji: '🍬',
    accent: 'from-amber-100 to-orange-50',
    description: 'Authentic Jharkhand-style crunchy sesame jaggery tilkut paired with flaky desi ghee khaja — freshly prepared by local Nirsa halwais.',
    reviews: [
      { user: 'Alok Jha', area: 'Vidyasagar Colony', rating: 5, text: 'Melts in mouth! Best local sweet box for guests.' },
    ],
  },
  {
    id: 'p28',
    name: 'Handwoven Jharkhand Cotton Gamcha',
    category: 'apparel-local',
    price: 129,
    mrp: 180,
    unit: '1 Pc (Full Length)',
    rating: 4.7,
    reviewsCount: 64,
    isFood: false,
    isVeg: true,
    inStock: true,
    isFlashDeal: false,
    isBestseller: false,
    emoji: '🧣',
    accent: 'from-red-100 to-amber-50',
    description: 'Traditional soft, super-absorbent handloom cotton gamcha woven by local artisans. Lightweight, quick-drying, and durable.',
    reviews: [
      { user: 'Dinesh Mahato', area: 'Mugma', rating: 5, text: 'Pure cotton, very soft after first wash.' },
    ],
  },
];

const INITIAL_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Home',
    name: 'Guest Shopper',
    phone: '9876543210',
    landmark: 'Vidyasagar Colony',
    details: 'House No. 14, Near Primary School, Vidyasagar Colony, Nirsa, Dhanbad, Jharkhand - 828205',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Shop / Work',
    name: 'Guest Shopper',
    phone: '9876543210',
    landmark: 'Nirsa Market',
    details: 'Main Road, Opposite Cinema Hall More, Nirsa Market, Dhanbad - 828205',
    isDefault: false,
  },
];

const NIRSA_LANDMARKS = [
  'Vidyasagar Colony',
  'Nirsa Market',
  'Cinema Hall More',
  'Mugma',
  'Dhanbad Road',
  'Nirsa Polytechnic Road',
  'G.T. Road Nirsa',
];

const ORDER_STEPS = [
  'Order Placed',
  'Confirmed',
  'Preparing/Packing',
  'Out for Delivery',
  'Delivered',
];

const INITIAL_ORDERS = [
  {
    id: 'GS-828205-1042',
    createdAt: 'Today, 6:15 PM',
    statusIndex: 2, // Preparing/Packing
    customerName: 'Rahul Chatterjee',
    phone: '9876543210',
    address: 'House No. 14, Vidyasagar Colony, Nirsa, Dhanbad - 828205',
    paymentMethod: 'UPI (PhonePe)',
    items: [
      { id: 'p7', name: 'Kolkata Style Chicken Dum Biryani', price: 149, mrp: 180, unit: '1 Full Plate', qty: 2, emoji: '🍛' },
      { id: 'p8', name: 'Steamed Veg Momos + Red Chutney', price: 60, mrp: 80, unit: '8 Pcs / 1 Plate', qty: 1, emoji: '🥟' },
    ],
    itemTotal: 358,
    mrpSavings: 82,
    deliveryFee: 0,
    couponCode: 'FIRST50',
    couponDiscount: 50,
    grandTotal: 308,
  },
  {
    id: 'GS-828205-1018',
    createdAt: 'Yesterday, 11:20 AM',
    statusIndex: 4, // Delivered
    customerName: 'Rahul Chatterjee',
    phone: '9876543210',
    address: 'Main Road, Nirsa Market, Dhanbad - 828205',
    paymentMethod: 'Cash on Delivery',
    items: [
      { id: 'p4', name: 'Aashirvaad Shudh Chakki Atta', price: 245, mrp: 280, unit: '5 kg', qty: 1, emoji: '🌾' },
      { id: 'p3', name: 'Amul Taaza Toned Milk', price: 28, mrp: 30, unit: '500 ml', qty: 2, emoji: '🥛' },
      { id: 'p1', name: 'Farm Fresh Hybrid Tomatoes', price: 24, mrp: 35, unit: '500g', qty: 1, emoji: '🍅' },
    ],
    itemTotal: 325,
    mrpSavings: 50,
    deliveryFee: 0,
    couponCode: 'NIRSA10',
    couponDiscount: 33,
    grandTotal: 292,
  },
];

// --- Helper Components ---
function VegBadge({ isVeg }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-sm border-2 bg-white shrink-0 ${
        isVeg ? 'border-green-600' : 'border-red-600'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}
      />
    </span>
  );
}

function DiscountBadge({ price, mrp }) {
  const pct = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  if (pct <= 0) return null;
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[11px] font-extrabold bg-green-600 text-white tracking-tight shadow-sm">
      {pct}% OFF
    </span>
  );
}

function FakeUpiQr({ amount, upiId }) {
  // Deterministic crisp SVG QR matrix visual
  const pattern = [
    '1111111010101111111',
    '1000001001001000001',
    '1011101011101011101',
    '1011101000101011101',
    '1011101010101011101',
    '1000001001001000001',
    '1111111010101111111',
    '0000000011000000000',
    '1011011100110110101',
    '0100100011001001010',
    '1101110101011101101',
    '0000000010100010010',
    '1111111011011011101',
    '1000001000100100010',
    '1011101011101110101',
    '1011101001000101110',
    '1011101010111010011',
    '1000001001000101100',
    '1111111011011010111',
  ];
  return (
    <div className="flex flex-col items-center p-3 bg-white border border-gray-200 rounded-xl shadow-sm">
      <svg viewBox="0 0 19 19" className="w-32 h-32 text-gray-900">
        {pattern.map((row, r) =>
          row.split('').map((cell, c) =>
            cell === '1' ? (
              <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="currentColor" />
            ) : null
          )
        )}
      </svg>
      <p className="text-xs font-bold text-gray-800 mt-2">Scan & Pay ₹{amount}</p>
      <p className="text-[11px] text-gray-500">Ghar Seva Merchant • {upiId || 'gharseva@upi'}</p>
    </div>
  );
}

// --- Main App Component ---
export default function App() {
  // Core persisted state
  const [products, setProducts] = useState(() => storageGet('gs_products_v1', INITIAL_PRODUCTS));
  const [cart, setCart] = useState(() => storageGet('gs_cart_v1', {}));
  const [wishlist, setWishlist] = useState(() => storageGet('gs_wishlist_v1', ['p7', 'p27']));
  const [user, setUser] = useState(() => storageGet('gs_user_v1', null));
  const [addresses, setAddresses] = useState(() => storageGet('gs_addresses_v1', INITIAL_ADDRESSES));
  const [orders, setOrders] = useState(() => storageGet('gs_orders_v1', INITIAL_ORDERS));

  // Navigation & View state
  const [activeView, setActiveView] = useState('home'); // 'home' | 'category' | 'orders' | 'account' | 'admin'
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [accountTab, setAccountTab] = useState('addresses'); // 'addresses' | 'wishlist' | 'orders'
  const [trackedOrderId, setTrackedOrderId] = useState(null);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [minRating, setMinRating] = useState(0);
  const [vegOnly, setVegOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);

  // Hero & Flash Deals Timer
  const [heroIndex, setHeroIndex] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [flashSeconds, setFlashSeconds] = useState(3 * 3600 + 42 * 60 + 18);

  // Modals & Drawers
  const [activeProductId, setActiveProductId] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [adminPinError, setAdminPinError] = useState('');

  // Cart / Coupon / Checkout state
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponFeedback, setCouponFeedback] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState(() => {
    const saved = storageGet('gs_addresses_v1', INITIAL_ADDRESSES);
    const def = saved.find((a) => a.isDefault) || saved[0];
    return def ? def.id : 'addr-1';
  });
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'cod'
  const [upiApp, setUpiApp] = useState('PhonePe');
  const [upiId, setUpiId] = useState('nirsa@ybl');
  const [cardDetails, setCardDetails] = useState({ number: '', name: '', expiry: '', cvv: '' });
  const [checkoutError, setCheckoutError] = useState('');

  // Auth modal state
  const [authMode, setAuthMode] = useState('phone'); // 'phone' | 'email'
  const [authForm, setAuthForm] = useState({ name: '', phone: '', email: '', password: '' });
  const [authError, setAuthError] = useState('');

  // Address form state
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: 'Home',
    name: '',
    phone: '',
    landmark: 'Vidyasagar Colony',
    details: '',
  });

  // Admin state
  const [adminTab, setAdminTab] = useState('dashboard'); // 'dashboard' | 'products' | 'orders'
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [newProductForm, setNewProductForm] = useState({
    name: '',
    category: 'groceries',
    price: '',
    mrp: '',
    unit: '',
    emoji: '📦',
    isFood: true,
    isVeg: true,
    isFlashDeal: false,
    description: '',
  });

  // Toast notification
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3000);
  };

  // Sync to localStorage
  useEffect(() => storageSet('gs_products_v1', products), [products]);
  useEffect(() => storageSet('gs_cart_v1', cart), [cart]);
  useEffect(() => storageSet('gs_wishlist_v1', wishlist), [wishlist]);
  useEffect(() => storageSet('gs_user_v1', user), [user]);
  useEffect(() => storageSet('gs_addresses_v1', addresses), [addresses]);
  useEffect(() => storageSet('gs_orders_v1', orders), [orders]);

  // Hero auto-slider
  useEffect(() => {
    if (heroPaused || activeView !== 'home') return;
    const id = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(id);
  }, [heroPaused, activeView]);

  // Flash deal countdown timer
  useEffect(() => {
    const id = setInterval(() => {
      setFlashSeconds((prev) => (prev > 0 ? prev - 1 : 3 * 3600 + 42 * 60 + 18));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const formatTimer = (secs) => {
    const h = String(Math.floor(secs / 3600)).padStart(2, '0');
    const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    return { h, m, s };
  };

  // --- Cart Calculations ---
  const cartItems = useMemo(() => {
    return Object.entries(cart)
      .map(([id, qty]) => {
        const product = products.find((p) => p.id === id);
        if (!product || qty <= 0) return null;
        return { ...product, qty };
      })
      .filter(Boolean);
  }, [cart, products]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const billSummary = useMemo(() => {
    const itemTotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const mrpTotal = cartItems.reduce((sum, i) => sum + i.mrp * i.qty, 0);
    const mrpSavings = Math.max(0, mrpTotal - itemTotal);
    const deliveryFee = itemTotal === 0 || itemTotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
    let couponDiscount = 0;
    if (appliedCoupon === 'NIRSA10') {
      couponDiscount = Math.round(itemTotal * 0.1);
    } else if (appliedCoupon === 'FIRST50') {
      couponDiscount = itemTotal >= 249 ? 50 : 0;
    }
    const grandTotal = Math.max(0, itemTotal + deliveryFee - couponDiscount);
    const amountForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - itemTotal);
    const freeDeliveryProgress = Math.min(100, Math.round((itemTotal / FREE_DELIVERY_THRESHOLD) * 100));
    return {
      itemTotal,
      mrpTotal,
      mrpSavings,
      deliveryFee,
      couponDiscount,
      grandTotal,
      amountForFreeDelivery,
      freeDeliveryProgress,
    };
  }, [cartItems, appliedCoupon]);

  // Auto-drop FIRST50 if cart drops below ₹249
  useEffect(() => {
    if (appliedCoupon === 'FIRST50' && billSummary.itemTotal < 249) {
      setAppliedCoupon(null);
      setCouponFeedback({ type: 'error', text: 'FIRST50 removed (requires ₹249+ item total).' });
    }
  }, [appliedCoupon, billSummary.itemTotal]);

  // --- Cart & Wishlist Actions ---
  const addToCart = (product) => {
    if (!product.inStock) {
      showToast('This item is currently out of stock.', 'error');
      return;
    }
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
    showToast(`Added ${product.name} to cart`);
  };

  const updateCartQty = (productId, delta) => {
    setCart((prev) => {
      const nextQty = (prev[productId] || 0) + delta;
      const updated = { ...prev };
      if (nextQty <= 0) {
        delete updated[productId];
      } else {
        updated[productId] = nextQty;
      }
      return updated;
    });
  };

  const toggleWishlist = (productId) => {
    const exists = wishlist.includes(productId);
    setWishlist((prev) =>
      exists ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
    showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist ❤️');
  };

  const applyCoupon = (codeRaw) => {
    const code = (codeRaw || couponInput).trim().toUpperCase();
    if (!code) {
      setCouponFeedback({ type: 'error', text: 'Please enter a promo code.' });
      return;
    }
    if (code === 'NIRSA10') {
      if (billSummary.itemTotal <= 0) {
        setCouponFeedback({ type: 'error', text: 'Add items to your cart first.' });
        return;
      }
      setAppliedCoupon('NIRSA10');
      setCouponInput('NIRSA10');
      setCouponFeedback({ type: 'success', text: 'NIRSA10 applied! You save 10% on this order.' });
      showToast('Coupon NIRSA10 applied!');
    } else if (code === 'FIRST50') {
      if (billSummary.itemTotal < 249) {
        setCouponFeedback({
          type: 'error',
          text: `Add ₹${249 - billSummary.itemTotal} more to unlock FIRST50 (min order ₹249).`,
        });
        return;
      }
      setAppliedCoupon('FIRST50');
      setCouponInput('FIRST50');
      setCouponFeedback({ type: 'success', text: 'FIRST50 applied! Flat ₹50 OFF unlocked.' });
      showToast('Coupon FIRST50 applied!');
    } else {
      setCouponFeedback({ type: 'error', text: 'Invalid code. Try NIRSA10 or FIRST50.' });
    }
  };

  // --- Filtered & Sorted Products ---
  const filteredProducts = useMemo(() => {
    let list = [...products];
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) => {
        const cat = CATEGORIES.find((c) => c.id === p.category);
        return (
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (cat && cat.name.toLowerCase().includes(q))
        );
      });
    }
    if (minRating > 0) {
      list = list.filter((p) => p.rating >= minRating);
    }
    if (vegOnly) {
      list = list.filter((p) => p.isVeg);
    }
    if (inStockOnly) {
      list = list.filter((p) => p.inStock);
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'discount') {
      list.sort((a, b) => (b.mrp - b.price) / b.mrp - (a.mrp - a.price) / a.mrp);
    }
    return list;
  }, [products, selectedCategory, searchQuery, minRating, vegOnly, inStockOnly, sortBy]);

  const openCategoryView = (categoryId) => {
    setSelectedCategory(categoryId);
    setActiveView('category');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Auth Handlers ---
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    if (authMode === 'phone') {
      const cleanPhone = authForm.phone.replace(/\D/g, '');
      if (cleanPhone.length < 10) {
        setAuthError('Please enter a valid 10-digit mobile number.');
        return;
      }
      const newUser = {
        name: authForm.name.trim() || 'Nirsa Shopper',
        phone: cleanPhone.slice(-10),
        email: '',
        isGuest: false,
      };
      setUser(newUser);
      setAuthModalOpen(false);
      showToast(`Welcome to Ghar Seva, ${newUser.name}!`);
    } else {
      if (!authForm.email.includes('@')) {
        setAuthError('Please enter a valid email address.');
        return;
      }
      const newUser = {
        name: authForm.name.trim() || authForm.email.split('@')[0],
        phone: '9113100865',
        email: authForm.email.trim(),
        isGuest: false,
      };
      setUser(newUser);
      setAuthModalOpen(false);
      showToast(`Signed in as ${newUser.name}`);
    }
  };

  const handleGuestLogin = () => {
    const guest = { name: 'Guest Shopper', phone: '9876543210', email: '', isGuest: true };
    setUser(guest);
    setAuthModalOpen(false);
    showToast('Continuing as Guest in Nirsa (828205)');
  };

  const handleLogout = () => {
    setUser(null);
    showToast('Signed out successfully');
  };

  // --- Address Handlers ---
  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.details.trim()) {
      showToast('Please enter house/street details.', 'error');
      return;
    }
    const created = {
      id: `addr-${Date.now()}`,
      label: newAddress.label || 'Home',
      name: newAddress.name.trim() || user?.name || 'Nirsa Customer',
      phone: newAddress.phone.trim() || user?.phone || '9876543210',
      landmark: newAddress.landmark,
      details: `${newAddress.details.trim()}, ${newAddress.landmark}, Nirsa, Dhanbad, Jharkhand - 828205`,
      isDefault: addresses.length === 0,
    };
    setAddresses((prev) => [...prev, created]);
    setSelectedAddressId(created.id);
    setNewAddress({ label: 'Home', name: '', phone: '', landmark: 'Vidyasagar Colony', details: '' });
    setShowAddressForm(false);
    showToast('New Nirsa delivery address saved!');
  };

  const setDefaultAddress = (id) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
    setSelectedAddressId(id);
    showToast('Default delivery address updated');
  };

  const deleteAddress = (id) => {
    if (addresses.length <= 1) {
      showToast('Keep at least one delivery address.', 'error');
      return;
    }
    const remaining = addresses.filter((a) => a.id !== id);
    setAddresses(remaining);
    if (selectedAddressId === id) {
      setSelectedAddressId(remaining[0].id);
    }
    showToast('Address deleted');
  };

  // --- Checkout & WhatsApp Order ---
  const selectedAddressObj =
    addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const handlePlaceOrder = () => {
    setCheckoutError('');
    if (cartItems.length === 0) {
      setCheckoutError('Your cart is empty.');
      return;
    }
    if (paymentMethod === 'upi' && !upiId.includes('@')) {
      setCheckoutError('Please enter a valid UPI ID (e.g., name@ybl or name@okaxis).');
      return;
    }
    if (paymentMethod === 'card') {
      const digits = cardDetails.number.replace(/\s/g, '');
      if (digits.length < 12 || !cardDetails.name.trim() || !cardDetails.expiry.trim() || cardDetails.cvv.length < 3) {
        setCheckoutError('Please complete all Credit/Debit Card fields.');
        return;
      }
    }

    const orderId = `GS-828205-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
    const paymentLabel =
      paymentMethod === 'upi'
        ? `UPI (${upiApp} • ${upiId})`
        : paymentMethod === 'card'
        ? `Card (•••• ${cardDetails.number.replace(/\s/g, '').slice(-4) || '4242'})`
        : 'Cash on Delivery (COD)';

    const newOrder = {
      id: orderId,
      createdAt: `Today, ${timeStr}`,
      statusIndex: 0,
      customerName: user?.name || selectedAddressObj?.name || 'Nirsa Customer',
      phone: user?.phone || selectedAddressObj?.phone || '9876543210',
      address: selectedAddressObj?.details || 'Vidyasagar Colony, Nirsa, Dhanbad - 828205',
      paymentMethod: paymentLabel,
      items: cartItems.map((i) => ({
        id: i.id,
        name: i.name,
        price: i.price,
        mrp: i.mrp,
        unit: i.unit,
        qty: i.qty,
        emoji: i.emoji,
      })),
      itemTotal: billSummary.itemTotal,
      mrpSavings: billSummary.mrpSavings,
      deliveryFee: billSummary.deliveryFee,
      couponCode: appliedCoupon,
      couponDiscount: billSummary.couponDiscount,
      grandTotal: billSummary.grandTotal,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart({});
    setAppliedCoupon(null);
    setCouponInput('');
    setCouponFeedback(null);
    setCheckoutOpen(false);
    setCartOpen(false);
    setTrackedOrderId(orderId);
    setActiveView('orders');
    showToast(`Order ${orderId} placed! Delivering in 30–45 mins.`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleWhatsAppOrder = () => {
    if (cartItems.length === 0) {
      showToast('Add items to cart before ordering on WhatsApp.', 'error');
      return;
    }
    const itemsText = cartItems
      .map((i, idx) => `${idx + 1}. ${i.name} (${i.unit}) x ${i.qty} = ₹${i.price * i.qty}`)
      .join('\n');
    const addrText = selectedAddressObj?.details || 'Nirsa, Dhanbad - 828205';
    const msg = [
      '🛒 *New Order — Ghar Seva (Nirsa, 828205)*',
      '--------------------------------',
      itemsText,
      '--------------------------------',
      `Item Total: ₹${billSummary.itemTotal}`,
      billSummary.couponDiscount > 0
        ? `Coupon (${appliedCoupon}): -₹${billSummary.couponDiscount}`
        : null,
      `Delivery Fee: ${billSummary.deliveryFee === 0 ? 'FREE' : `₹${billSummary.deliveryFee}`}`,
      `*Grand Total: ₹${billSummary.grandTotal}*`,
      '',
      `📍 *Delivery Address:* ${addrText}`,
      `👤 *Customer:* ${user?.name || selectedAddressObj?.name || 'Nirsa Customer'}`,
    ]
      .filter(Boolean)
      .join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opening WhatsApp with your formatted order summary!');
  };

  const handleReorder = (order) => {
    const nextCart = { ...cart };
    let added = 0;
    order.items.forEach((item) => {
      const liveProd = products.find((p) => p.id === item.id);
      if (liveProd && liveProd.inStock) {
        nextCart[item.id] = (nextCart[item.id] || 0) + item.qty;
        added += item.qty;
      }
    });
    if (added === 0) {
      showToast('Items from this order are currently unavailable.', 'error');
      return;
    }
    setCart(nextCart);
    setCartOpen(true);
    showToast(`Added ${added} item(s) from ${order.id} to your cart!`);
  };

  // --- Admin Handlers ---
  const handleAdminUnlock = (e) => {
    e.preventDefault();
    if (adminPinInput.trim() === '1234') {
      setAdminUnlocked(true);
      setAdminPinError('');
      showToast('Admin Panel Unlocked');
    } else {
      setAdminPinError('Incorrect PIN. Use 1234 or click Demo Access.');
    }
  };

  const handleAdminAddProduct = (e) => {
    e.preventDefault();
    const price = Number(newProductForm.price);
    const mrp = Number(newProductForm.mrp);
    if (!newProductForm.name.trim() || !price || !mrp || !newProductForm.unit.trim()) {
      showToast('Please fill Name, Price, MRP, and Unit.', 'error');
      return;
    }
    const created = {
      id: `p-${Date.now()}`,
      name: newProductForm.name.trim(),
      category: newProductForm.category,
      price,
      mrp: Math.max(price, mrp),
      unit: newProductForm.unit.trim(),
      rating: 4.7,
      reviewsCount: 1,
      isFood: newProductForm.isFood,
      isVeg: newProductForm.isVeg,
      inStock: true,
      isFlashDeal: newProductForm.isFlashDeal,
      isBestseller: false,
      emoji: newProductForm.emoji || '📦',
      accent: 'from-emerald-100 to-green-50',
      description:
        newProductForm.description.trim() ||
        'Fresh quality product delivered fast across Nirsa (828205) by Ghar Seva.',
      reviews: [],
    };
    setProducts((prev) => [created, ...prev]);
    setNewProductForm({
      name: '',
      category: 'groceries',
      price: '',
      mrp: '',
      unit: '',
      emoji: '📦',
      isFood: true,
      isVeg: true,
      isFlashDeal: false,
      description: '',
    });
    showToast(`Added "${created.name}" to live store!`);
  };

  const handleAdminUpdateProduct = (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    setProducts((prev) =>
      prev.map((p) =>
        p.id === editingProduct.id
          ? {
              ...p,
              name: editingProduct.name,
              price: Number(editingProduct.price) || p.price,
              mrp: Math.max(Number(editingProduct.price) || p.price, Number(editingProduct.mrp) || p.mrp),
              unit: editingProduct.unit,
              isFlashDeal: editingProduct.isFlashDeal,
            }
          : p
      )
    );
    setEditingProduct(null);
    showToast('Product updated on live storefront!');
  };

  const handleAdminToggleStock = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, inStock: !p.inStock } : p))
    );
    showToast('Stock status updated');
  };

  const handleAdminDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setDeleteConfirmId(null);
    showToast('Product removed from catalog');
  };

  const handleAdminAdvanceOrder = (orderId, nextIndex) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, statusIndex: Math.min(ORDER_STEPS.length - 1, nextIndex) } : o
      )
    );
    showToast(`Order ${orderId} updated to "${ORDER_STEPS[nextIndex]}"`);
  };

  // --- Reusable Product Card ---
  const renderProductCard = (product, compact = false) => {
    const qty = cart[product.id] || 0;
    const isWished = wishlist.includes(product.id);
    return (
      <div
        key={product.id}
        className={`group bg-white rounded-2xl border border-gray-200/80 shadow-sm hover:shadow-md hover:border-green-300 transition-all duration-200 flex flex-col overflow-hidden ${
          compact ? 'w-[172px] sm:w-[200px] shrink-0' : 'w-full'
        } ${!product.inStock ? 'opacity-75' : ''}`}
      >
        {/* Visual Box */}
        <div
          onClick={() => setActiveProductId(product.id)}
          className={`relative cursor-pointer bg-gradient-to-br ${product.accent} h-32 sm:h-36 flex items-center justify-center overflow-hidden`}
        >
          {/* Decorative SVG circles */}
          <svg
            className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
            viewBox="0 0 200 140"
            fill="none"
          >
            <circle cx="170" cy="20" r="45" fill="white" />
            <circle cx="25" cy="125" r="35" fill="white" />
          </svg>

          <span className="text-5xl sm:text-6xl transform group-hover:scale-110 transition-transform duration-200 select-none drop-shadow-sm">
            {product.emoji}
          </span>

          {/* Top Left Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
            <DiscountBadge price={product.price} mrp={product.mrp} />
            {product.isFlashDeal && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-bold bg-orange-500 text-white shadow-sm">
                <Zap className="w-2.5 h-2.5 fill-current" /> FLASH
              </span>
            )}
            {!product.isFlashDeal && product.isBestseller && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-yellow-400 text-gray-900 shadow-sm">
                ★ BESTSELLER
              </span>
            )}
          </div>

          {/* Wishlist Heart */}
          <button
            type="button"
            aria-label="Toggle wishlist"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 hover:bg-white shadow-sm flex items-center justify-center transition-transform active:scale-90"
          >
            <Heart
              className={`w-4 h-4 ${
                isWished ? 'fill-red-500 text-red-500' : 'text-gray-400 hover:text-red-500'
              }`}
            />
          </button>

          {/* Bottom Left Veg/Non-Veg + Delivery ETA */}
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
            {product.isFood ? <VegBadge isVeg={product.isVeg} /> : <span />}
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-white/90 text-[10px] font-semibold text-gray-700 shadow-sm">
              <Clock className="w-2.5 h-2.5 text-green-600" /> 35m
            </span>
          </div>

          {!product.inStock && (
            <div className="absolute inset-0 bg-gray-900/45 flex items-center justify-center">
              <span className="px-2.5 py-1 rounded-full bg-red-600 text-white text-xs font-bold tracking-wide">
                OUT OF STOCK
              </span>
            </div>
          )}
        </div>

        {/* Info Body */}
        <div className="p-3 flex flex-col flex-1 justify-between gap-2">
          <div>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-[11px] font-medium text-gray-500 truncate">
                {product.unit}
              </span>
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-green-50 text-green-700 text-[11px] font-bold shrink-0">
                {product.rating.toFixed(1)}
                <Star className="w-2.5 h-2.5 fill-green-600 text-green-600" />
              </span>
            </div>
            <h3
              onClick={() => setActiveProductId(product.id)}
              className="text-sm font-bold text-gray-900 leading-snug line-clamp-2 cursor-pointer hover:text-green-700 transition-colors"
            >
              {product.name}
            </h3>
          </div>

          {/* Price & ADD / Stepper */}
          <div className="flex items-end justify-between gap-2 pt-1">
            <div>
              <div className="text-base font-extrabold text-gray-900 leading-none">
                ₹{product.price}
              </div>
              {product.mrp > product.price && (
                <div className="text-xs text-gray-400 line-through mt-0.5">
                  ₹{product.mrp}
                </div>
              )}
            </div>

            {!product.inStock ? (
              <button
                type="button"
                disabled
                className="px-2.5 py-1.5 rounded-lg bg-gray-100 text-gray-400 text-xs font-bold cursor-not-allowed"
              >
                Sold Out
              </button>
            ) : qty === 0 ? (
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="px-4 py-1.5 rounded-lg border-2 border-green-600 bg-green-50 hover:bg-green-600 text-green-700 hover:text-white text-xs font-extrabold tracking-wide transition-all active:scale-95 shadow-sm"
              >
                ADD
              </button>
            ) : (
              <div className="inline-flex items-center rounded-lg bg-green-600 text-white shadow-sm overflow-hidden">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => updateCartQty(product.id, -1)}
                  className="px-2 py-1.5 hover:bg-green-700 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-2 text-xs font-extrabold min-w-[22px] text-center">
                  {qty}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => updateCartQty(product.id, 1)}
                  className="px-2 py-1.5 hover:bg-green-700 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // --- Active Product Detail ---
  const activeProduct = products.find((p) => p.id === activeProductId);
  const similarProducts = useMemo(() => {
    if (!activeProduct) return [];
    return products
      .filter((p) => p.category === activeProduct.category && p.id !== activeProduct.id)
      .slice(0, 4);
  }, [activeProduct, products]);

  // --- Admin KPIs ---
  const adminStats = useMemo(() => {
    const totalRevenue = orders.reduce((s, o) => s + o.grandTotal, 0);
    const activeProducts = products.filter((p) => p.inStock).length;
    const pendingDeliveries = orders.filter((o) => o.statusIndex < ORDER_STEPS.length - 1).length;
    return {
      totalOrders: orders.length,
      totalRevenue,
      activeProducts,
      pendingDeliveries,
    };
  }, [orders, products]);

  const timer = formatTimer(flashSeconds);
  const flashDeals = products.filter((p) => p.isFlashDeal);
  const biryaniMomos = products.filter((p) => p.category === 'hot-food');
  const groceriesDairy = products.filter((p) => p.category === 'groceries');
  const stationeryItems = products.filter((p) => p.category === 'stationery');

  const activeTrackedOrder =
    orders.find((o) => o.id === trackedOrderId) || orders[0] || null;

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-gray-900 font-sans pb-20 md:pb-0 overflow-x-hidden">
      {/* --- Toast Notification --- */}
      {toast && (
        <div className="fixed top-20 right-4 z-[90] max-w-xs animate-bounce">
          <div
            className={`flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg text-sm font-semibold text-white ${
              toast.type === 'error' ? 'bg-red-600' : 'bg-gray-900 border border-green-500'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 text-red-200" />
            ) : (
              <CheckCircle2 className="w-4 h-4 shrink-0 text-green-400" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* --- Top Promotional Micro-Bar --- */}
      <div className="bg-green-700 text-white text-[11px] sm:text-xs py-1.5 px-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center gap-1 bg-yellow-400 text-gray-900 px-1.5 py-0.5 rounded font-extrabold text-[10px]">
              NIRSA'S 1ST
            </span>
            <span>Free Delivery above ₹199 • Use <strong>NIRSA10</strong> or <strong>FIRST50</strong></span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-green-100">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-yellow-300 flex items-center gap-1 transition-colors"
            >
              <Phone className="w-3 h-3" /> +91 91131 00865
            </a>
            <span>Open 9 AM – 8 PM</span>
          </div>
        </div>
      </div>

      {/* --- Sticky Header --- */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex items-center gap-3 justify-between">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => {
              setActiveView('home');
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="flex items-center gap-2 text-left shrink-0 group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-600 to-emerald-500 text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <div className="text-lg sm:text-xl font-black tracking-tight leading-none text-gray-900">
                <span className="text-green-600">घर</span> Seva
              </div>
              <div className="text-[10px] font-semibold text-orange-500 tracking-wide">
                Your Home, Our Service
              </div>
            </div>
          </button>

          {/* Nirsa Location Pill */}
          <button
            type="button"
            onClick={() => {
              setActiveView('account');
              setAccountTab('addresses');
            }}
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-200 hover:bg-green-100 transition-colors shrink-0"
          >
            <MapPin className="w-4 h-4 text-green-600 shrink-0" />
            <div className="text-left leading-tight">
              <div className="text-xs font-bold text-gray-900">
                Delivering to Nirsa, 828205
              </div>
              <div className="text-[10px] font-medium text-green-700">
                9 AM – 8 PM • 30–45 mins
              </div>
            </div>
          </button>

          {/* Live Search Bar (Desktop) */}
          <div className="hidden md:flex flex-1 max-w-xl relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim() && activeView !== 'category') {
                  setSelectedCategory('all');
                  setActiveView('category');
                }
              }}
              placeholder='Search "Biryani", "Momos", "Atta", "Notebooks"...'
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-gray-100 border border-transparent focus:bg-white focus:border-green-500 focus:ring-2 focus:ring-green-200 text-sm outline-none transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Admin Toggle */}
            <button
              type="button"
              onClick={() => setActiveView(activeView === 'admin' ? 'home' : 'admin')}
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                activeView === 'admin'
                  ? 'bg-gray-900 text-yellow-400 border-gray-900'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>

            {/* Login / Account */}
            <button
              type="button"
              onClick={() => (user ? setActiveView('account') : setAuthModalOpen(true))}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-gray-50 hover:bg-gray-100 text-gray-800 border border-gray-200 transition-colors"
            >
              <User className="w-4 h-4 text-green-600" />
              <span className="max-w-[90px] truncate">
                {user ? user.name.split(' ')[0] : 'Login'}
              </span>
            </button>

            {/* Orders Quick Link (Desktop) */}
            <button
              type="button"
              onClick={() => setActiveView('orders')}
              className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-gray-50 hover:bg-gray-100 text-gray-800 border border-gray-200 transition-colors"
            >
              <Package className="w-4 h-4 text-orange-500" />
              <span>Orders</span>
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-95"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">
                {totalCartCount > 0 ? `₹${billSummary.grandTotal}` : 'Cart'}
              </span>
              {totalCartCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-yellow-400 text-gray-900 text-[11px] font-black leading-none">
                  {totalCartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Location + Search Row */}
        <div className="md:hidden px-3 pb-2.5 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <button
              type="button"
              onClick={() => {
                setActiveView('account');
                setAccountTab('addresses');
              }}
              className="flex items-center gap-1.5 text-gray-700 font-semibold truncate"
            >
              <MapPin className="w-3.5 h-3.5 text-green-600 shrink-0" />
              <span className="truncate">Delivering to Nirsa, 828205 • 9 AM – 8 PM</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveView(activeView === 'admin' ? 'home' : 'admin')}
              className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 border border-gray-200 shrink-0"
            >
              Admin
            </button>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (e.target.value.trim() && activeView !== 'category') {
                  setSelectedCategory('all');
                  setActiveView('category');
                }
              }}
              placeholder='Search Biryani, Momos, Groceries, Notebooks...'
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-gray-100 text-sm focus:bg-white focus:border-green-500 border border-transparent outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-3 sm:px-6 py-4 sm:py-6 space-y-6">
        {/* ================= HOME VIEW ================= */}
        {activeView === 'home' && (
          <>
            {/* 1. Auto-Sliding Hero Carousel */}
            <section
              onMouseEnter={() => setHeroPaused(true)}
              onMouseLeave={() => setHeroPaused(false)}
              className="relative rounded-3xl overflow-hidden shadow-md"
            >
              {(() => {
                const slide = HERO_SLIDES[heroIndex];
                return (
                  <div
                    className={`bg-gradient-to-r ${slide.bgGradient} text-white p-6 sm:p-10 md:p-12 transition-all duration-500 relative overflow-hidden`}
                  >
                    {/* Subtle decorative background circles */}
                    <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 pointer-events-none" />
                    <div className="absolute right-24 -bottom-16 w-44 h-44 rounded-full bg-yellow-400/20 pointer-events-none" />

                    <div className="relative z-10 grid md:grid-cols-12 gap-6 items-center">
                      <div className="md:col-span-8 space-y-3 sm:space-y-4">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-extrabold tracking-wide">
                          {slide.badge}
                        </span>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight tracking-tight">
                          {slide.title}
                        </h1>
                        <p className="text-sm sm:text-base text-white/90 max-w-xl">
                          {slide.subtitle}
                        </p>
                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => openCategoryView(slide.categoryId)}
                            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-sm shadow-md hover:scale-105 transition-transform ${slide.accentBg}`}
                          >
                            {slide.cta} <ArrowRight className="w-4 h-4" />
                          </button>
                          <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/20 text-xs font-bold">
                            <Tag className="w-3.5 h-3.5 text-yellow-300" /> {slide.offerTag}
                          </span>
                        </div>
                      </div>

                      <div className="hidden md:grid md:col-span-4 grid-cols-2 gap-3">
                        {slide.emojis.map((em, idx) => (
                          <div
                            key={idx}
                            className="bg-white/15 backdrop-blur-sm rounded-2xl h-24 flex items-center justify-center text-5xl shadow-inner border border-white/20"
                          >
                            {em}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Controls */}
                    <div className="relative z-10 flex items-center justify-between mt-6">
                      <div className="flex items-center gap-2">
                        {HERO_SLIDES.map((s, idx) => (
                          <button
                            key={s.id}
                            type="button"
                            aria-label={`Go to slide ${idx + 1}`}
                            onClick={() => setHeroIndex(idx)}
                            className={`h-2 rounded-full transition-all ${
                              idx === heroIndex ? 'w-8 bg-yellow-400' : 'w-2 bg-white/40 hover:bg-white/70'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label="Previous slide"
                          onClick={() =>
                            setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                          }
                          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next slide"
                          onClick={() => setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </section>

            {/* 2. Horizontal Quick Category Strip */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg sm:text-xl font-black text-gray-900">
                  Shop by Category
                </h2>
                <button
                  type="button"
                  onClick={() => openCategoryView('all')}
                  className="text-xs sm:text-sm font-bold text-green-600 hover:text-green-700 flex items-center gap-0.5"
                >
                  All 28 Items <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => openCategoryView(cat.id)}
                    className={`group p-3 rounded-2xl bg-white border ${cat.borderSoft} hover:border-green-500 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-2`}
                  >
                    <div
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center text-2xl sm:text-3xl shadow-sm group-hover:scale-110 transition-transform`}
                    >
                      {cat.emoji}
                    </div>
                    <span className="text-xs font-bold text-gray-800 leading-tight line-clamp-2">
                      {cat.shortName}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* 3. Flash Deals of the Day */}
            <section className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-400 rounded-3xl p-4 sm:p-6 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-white/95 text-orange-600 flex items-center justify-center shadow-sm">
                    <Flame className="w-6 h-6 fill-orange-500" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-black text-white drop-shadow-sm leading-tight">
                      Flash Deals of the Day
                    </h2>
                    <p className="text-xs font-semibold text-white/90">
                      Limited-time Nirsa market steals — grab before timer ends!
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 bg-gray-900 text-white px-3 py-1.5 rounded-xl shadow-sm">
                  <Clock className="w-4 h-4 text-yellow-400" />
                  <span className="text-xs font-semibold text-gray-300 mr-1">Ends in</span>
                  <span className="font-mono font-black text-sm text-yellow-400">
                    {timer.h}:{timer.m}:{timer.s}
                  </span>
                </div>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {flashDeals.map((p) => renderProductCard(p, true))}
              </div>
            </section>

            {/* 4. Category-Wise Carousels */}
            {/* Carousel A: Craving Biryani & Momos? */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-gray-900 flex items-center gap-2">
                    🍛 Craving Biryani & Momos?
                  </h2>
                  <p className="text-xs text-gray-500">Hot & freshly prepared in Nirsa kitchens</p>
                </div>
                <button
                  type="button"
                  onClick={() => openCategoryView('hot-food')}
                  className="px-3 py-1.5 rounded-lg bg-orange-50 text-orange-600 hover:bg-orange-100 text-xs font-extrabold flex items-center gap-1 transition-colors"
                >
                  See All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {biryaniMomos.map((p) => renderProductCard(p, true))}
              </div>
            </section>

            {/* Carousel B: Fresh Groceries & Dairy */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-gray-900 flex items-center gap-2">
                    🥬 Fresh Groceries & Dairy
                  </h2>
                  <p className="text-xs text-gray-500">Morning mandi veggies, Amul dairy & staples</p>
                </div>
                <button
                  type="button"
                  onClick={() => openCategoryView('groceries')}
                  className="px-3 py-1.5 rounded-lg bg-green-50 text-green-700 hover:bg-green-100 text-xs font-extrabold flex items-center gap-1 transition-colors"
                >
                  See All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {groceriesDairy.map((p) => renderProductCard(p, true))}
              </div>
            </section>

            {/* Carousel C: Stationery Essentials */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-gray-900 flex items-center gap-2">
                    📚 Stationery Essentials
                  </h2>
                  <p className="text-xs text-gray-500">Notebooks, pens & exam supplies at local prices</p>
                </div>
                <button
                  type="button"
                  onClick={() => openCategoryView('stationery')}
                  className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-extrabold flex items-center gap-1 transition-colors"
                >
                  See All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {stationeryItems.map((p) => renderProductCard(p, true))}
              </div>
            </section>

            {/* Promo Banner for WhatsApp Quick Order */}
            <section className="bg-white rounded-3xl border border-green-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-gray-900">
                    Prefer ordering on WhatsApp?
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    Send your grocery list or cart directly to Ghar Seva Nirsa on WhatsApp (+91 91131 00865).
                  </p>
                </div>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  'Hello Ghar Seva! I would like to place an order in Nirsa (828205).'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors shrink-0"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </a>
            </section>

            {/* Trust Strip */}
            <section className="grid sm:grid-cols-3 gap-3">
              {[
                {
                  icon: ShieldCheck,
                  title: '100% Trusted Local Service',
                  desc: 'Run by Nirsa locals with quality-checked products',
                  color: 'text-green-600 bg-green-50',
                },
                {
                  icon: Truck,
                  title: 'Super Fast Delivery in Nirsa',
                  desc: '30–45 mins across Vidyasagar Colony, Market & Mugma',
                  color: 'text-orange-600 bg-orange-50',
                },
                {
                  icon: Smartphone,
                  title: 'COD, UPI & WhatsApp Orders',
                  desc: 'Pay your way — GPay, PhonePe, Card, or Cash on Delivery',
                  color: 'text-blue-600 bg-blue-50',
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-4 border border-gray-200/80 shadow-sm flex items-center gap-3.5"
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-gray-900">{item.title}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </section>
          </>
        )}

        {/* ================= CATEGORY / CATALOG VIEW ================= */}
        {activeView === 'category' && (
          <section className="space-y-4">
            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-green-400'
                }`}
              >
                All Products ({products.length})
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-green-600 text-white shadow-sm'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-green-400'
                  }`}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.shortName}</span>
                </button>
              ))}
            </div>

            {/* Filter & Sort Bar */}
            <div className="bg-white rounded-2xl p-3.5 border border-gray-200 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-gray-500 mr-1">
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Filters:
                </span>

                {/* Veg Only Toggle */}
                <button
                  type="button"
                  onClick={() => setVegOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    vegOnly
                      ? 'bg-green-50 border-green-600 text-green-700'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <VegBadge isVeg={true} /> Veg Only
                </button>

                {/* In-Stock Toggle */}
                <button
                  type="button"
                  onClick={() => setInStockOnly((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors ${
                    inStockOnly
                      ? 'bg-emerald-50 border-emerald-600 text-emerald-700'
                      : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" /> In Stock Only
                </button>

                {/* Rating Filter */}
                <select
                  value={minRating}
                  onChange={(e) => setMinRating(Number(e.target.value))}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-gray-50 border border-gray-200 text-gray-700 outline-none focus:border-green-500"
                >
                  <option value={0}>All Ratings</option>
                  <option value={4.5}>4.5★ & above</option>
                  <option value={4.7}>4.7★ & above</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-gray-500">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold bg-gray-50 border border-gray-200 text-gray-800 outline-none focus:border-green-500"
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="discount">Biggest Discount</option>
                </select>
              </div>
            </div>

            {/* Results Heading */}
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-gray-900">
                {selectedCategory === 'all'
                  ? searchQuery
                    ? `Search results for "${searchQuery}"`
                    : 'All Ghar Seva Products'
                  : CATEGORIES.find((c) => c.id === selectedCategory)?.name}
                <span className="ml-2 text-xs font-semibold text-gray-500">
                  ({filteredProducts.length} items)
                </span>
              </h2>
              {(searchQuery || vegOnly || inStockOnly || minRating > 0 || selectedCategory !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setVegOnly(false);
                    setInStockOnly(false);
                    setMinRating(0);
                    setSelectedCategory('all');
                    setSortBy('featured');
                  }}
                  className="text-xs font-bold text-orange-600 hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>

            {/* Product Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-gray-200 space-y-3">
                <div className="text-5xl">🔍</div>
                <h3 className="text-lg font-bold text-gray-900">No matching products found</h3>
                <p className="text-sm text-gray-500">
                  Try clearing your filters or searching for Biryani, Atta, or Notebooks.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setVegOnly(false);
                    setInStockOnly(false);
                    setMinRating(0);
                    setSelectedCategory('all');
                  }}
                  className="px-4 py-2 rounded-xl bg-green-600 text-white text-sm font-bold"
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {filteredProducts.map((p) => renderProductCard(p, false))}
              </div>
            )}
          </section>
        )}

        {/* ================= LIVE ORDER TRACKING VIEW ================= */}
        {activeView === 'orders' && (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-black text-gray-900">Live Order Tracking</h1>
                <p className="text-xs sm:text-sm text-gray-500">
                  Track your Nirsa deliveries in real time or reorder past favorites in 1 click.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveView('home')}
                className="px-4 py-2 rounded-xl bg-green-600 text-white text-xs font-bold hover:bg-green-700"
              >
                + Continue Shopping
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center border border-gray-200 space-y-3">
                <div className="text-5xl">📦</div>
                <h3 className="text-lg font-bold">No orders placed yet</h3>
                <p className="text-sm text-gray-500">Place your first order in Nirsa and track it live here!</p>
                <button
                  type="button"
                  onClick={() => setActiveView('home')}
                  className="px-5 py-2.5 rounded-xl bg-green-600 text-white text-sm font-bold"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-5">
                {/* Active Order Live Tracker */}
                {activeTrackedOrder && (
                  <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 shadow-sm space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-extrabold">
                          <Truck className="w-3.5 h-3.5" /> {ORDER_STEPS[activeTrackedOrder.statusIndex]}
                        </span>
                        <h2 className="text-xl font-black text-gray-900 mt-2">
                          Order #{activeTrackedOrder.id}
                        </h2>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Placed {activeTrackedOrder.createdAt} • {activeTrackedOrder.paymentMethod}
                        </p>
                      </div>
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                          `Hello Ghar Seva Support! I need help with my Order #${activeTrackedOrder.id} in Nirsa.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold shadow-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" /> Need Help? Chat on WhatsApp
                      </a>
                    </div>

                    {/* Visual Step-by-Step Tracker */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs font-bold text-gray-500">
                        <span>Estimated Delivery: 30–45 mins in Nirsa</span>
                        <span className="text-green-600">
                          Step {activeTrackedOrder.statusIndex + 1} of {ORDER_STEPS.length}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
                        {ORDER_STEPS.map((step, idx) => {
                          const completed = idx <= activeTrackedOrder.statusIndex;
                          const isCurrent = idx === activeTrackedOrder.statusIndex;
                          return (
                            <div
                              key={step}
                              className={`p-3 rounded-2xl border flex sm:flex-col items-center sm:text-center gap-3 sm:gap-2 transition-all ${
                                isCurrent
                                  ? 'bg-green-50 border-green-500 shadow-sm'
                                  : completed
                                  ? 'bg-emerald-50/50 border-emerald-200'
                                  : 'bg-gray-50 border-gray-200 opacity-60'
                              }`}
                            >
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                                  completed
                                    ? 'bg-green-600 text-white'
                                    : 'bg-gray-200 text-gray-500'
                                }`}
                              >
                                {completed ? <Check className="w-4 h-4" /> : idx + 1}
                              </div>
                              <div className="text-xs font-extrabold text-gray-800 leading-tight">
                                {step}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <p className="text-[11px] text-gray-500 bg-yellow-50 border border-yellow-200 rounded-xl p-2.5">
                        💡 <strong>Tip:</strong> Open the <strong>Admin Panel</strong> (PIN: <code>1234</code>) and advance this order's status to watch this live tracker update instantaneously!
                      </p>
                    </div>

                    {/* Address & Items */}
                    <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
                      <div className="bg-gray-50 rounded-2xl p-4 space-y-1">
                        <div className="text-xs font-bold text-gray-500 uppercase">Delivery Address</div>
                        <div className="text-sm font-bold text-gray-900">{activeTrackedOrder.customerName}</div>
                        <div className="text-xs text-gray-600">{activeTrackedOrder.address}</div>
                      </div>
                      <div className="bg-gray-50 rounded-2xl p-4 space-y-1.5">
                        <div className="text-xs font-bold text-gray-500 uppercase">Bill Summary</div>
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>Item Total</span>
                          <span>₹{activeTrackedOrder.itemTotal}</span>
                        </div>
                        {activeTrackedOrder.couponDiscount > 0 && (
                          <div className="flex justify-between text-xs text-green-700 font-semibold">
                            <span>Coupon ({activeTrackedOrder.couponCode})</span>
                            <span>-₹{activeTrackedOrder.couponDiscount}</span>
                          </div>
                        )}
                        <div className="flex justify-between text-xs text-gray-600">
                          <span>Delivery Fee</span>
                          <span>{activeTrackedOrder.deliveryFee === 0 ? 'FREE' : `₹${activeTrackedOrder.deliveryFee}`}</span>
                        </div>
                        <div className="flex justify-between text-sm font-black text-gray-900 pt-1 border-t border-gray-200">
                          <span>Grand Total</span>
                          <span>₹{activeTrackedOrder.grandTotal}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-gray-500 uppercase">Items Ordered</div>
                      <div className="divide-y divide-gray-100 border border-gray-200 rounded-2xl overflow-hidden">
                        {activeTrackedOrder.items.map((item, idx) => (
                          <div key={idx} className="p-3 flex items-center justify-between bg-white">
                            <div className="flex items-center gap-3">
                              <span className="text-2xl">{item.emoji}</span>
                              <div>
                                <div className="text-sm font-bold text-gray-900">{item.name}</div>
                                <div className="text-xs text-gray-500">
                                  {item.unit} × {item.qty}
                                </div>
                              </div>
                            </div>
                            <div className="text-sm font-extrabold text-gray-900">
                              ₹{item.price * item.qty}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Order History Sidebar */}
                <div className="lg:col-span-4 space-y-3">
                  <h3 className="text-sm font-black text-gray-700 uppercase tracking-wide">
                    All Orders ({orders.length})
                  </h3>
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      onClick={() => setTrackedOrderId(order.id)}
                      className={`p-4 rounded-2xl bg-white border cursor-pointer transition-all space-y-2.5 ${
                        activeTrackedOrder?.id === order.id
                          ? 'border-green-600 ring-2 ring-green-100 shadow-sm'
                          : 'border-gray-200 hover:border-green-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-gray-900">{order.id}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                            order.statusIndex === 4
                              ? 'bg-green-100 text-green-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}
                        >
                          {ORDER_STEPS[order.statusIndex]}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {order.createdAt} • {order.items.reduce((s, i) => s + i.qty, 0)} item(s) •{' '}
                        <strong className="text-gray-900">₹{order.grandTotal}</strong>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReorder(order);
                        }}
                        className="w-full py-2 rounded-xl bg-green-50 hover:bg-green-600 text-green-700 hover:text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Reorder in 1 Click
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* ================= ACCOUNT DASHBOARD VIEW ================= */}
        {activeView === 'account' && (
          <section className="space-y-5">
            {/* User Profile Header Card */}
            <div className="bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-500 text-white flex items-center justify-center text-xl font-black shadow-sm">
                  {user ? user.name.charAt(0).toUpperCase() : 'G'}
                </div>
                <div>
                  <h1 className="text-xl font-black text-gray-900">
                    {user ? user.name : 'Welcome to Ghar Seva'}
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {user
                      ? `${user.phone ? `+91 ${user.phone}` : ''} ${user.email ? `• ${user.email}` : ''} ${
                          user.isGuest ? '(Guest Mode)' : '• Verified Nirsa Member'
                        }`
                      : 'Sign in with Phone or Email to sync your addresses, wishlist & orders.'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {user ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 text-xs font-extrabold transition-colors"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setAuthModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold shadow-sm"
                  >
                    <User className="w-4 h-4" /> Login / Sign Up
                  </button>
                )}
              </div>
            </div>

            {/* Account Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { id: 'addresses', label: `Saved Addresses (${addresses.length})`, icon: MapPin },
                { id: 'wishlist', label: `Wishlist (${wishlist.length})`, icon: Heart },
                { id: 'orders', label: `Order History (${orders.length})`, icon: ClipboardList },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setAccountTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all ${
                      accountTab === tab.id
                        ? 'bg-green-600 text-white shadow-sm'
                        : 'bg-white text-gray-700 border border-gray-200 hover:border-green-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" /> {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab 1: Saved Addresses */}
            {accountTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black text-gray-900">Nirsa Delivery Addresses (PIN 828205)</h2>
                  <button
                    type="button"
                    onClick={() => setShowAddressForm((s) => !s)}
                    className="px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Add New Address
                  </button>
                </div>

                {showAddressForm && (
                  <form
                    onSubmit={handleAddAddress}
                    className="bg-white rounded-2xl border border-green-300 p-5 shadow-sm grid sm:grid-cols-2 gap-3"
                  >
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1">Address Label</label>
                      <select
                        value={newAddress.label}
                        onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                      >
                        <option>Home</option>
                        <option>Shop / Work</option>
                        <option>Hostel / PG</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1">Nirsa Landmark</label>
                      <select
                        value={newAddress.landmark}
                        onChange={(e) => setNewAddress({ ...newAddress, landmark: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                      >
                        {NIRSA_LANDMARKS.map((lm) => (
                          <option key={lm}>{lm}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1">Receiver Name</label>
                      <input
                        type="text"
                        placeholder="e.g., Rohit Kumar"
                        value={newAddress.name}
                        onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="10-digit mobile"
                        value={newAddress.phone}
                        onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-gray-600 mb-1">
                        House No., Lane / Building Details (PIN 828205)
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., House No. 22, Near Durga Mandir"
                        value={newAddress.details}
                        onChange={(e) => setNewAddress({ ...newAddress, details: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                      />
                    </div>
                    <div className="sm:col-span-2 flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowAddressForm(false)}
                        className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 rounded-xl bg-green-600 text-white text-xs font-extrabold"
                      >
                        Save Nirsa Address
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className={`p-4 rounded-2xl bg-white border shadow-sm space-y-2 ${
                        addr.isDefault ? 'border-green-500 ring-1 ring-green-200' : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-extrabold">
                            {addr.label}
                          </span>
                          <span className="text-xs font-semibold text-orange-600">
                            {addr.landmark}
                          </span>
                        </div>
                        {addr.isDefault && (
                          <span className="text-[11px] font-bold text-green-600 flex items-center gap-0.5">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Default
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-bold text-gray-900">{addr.name} • {addr.phone}</p>
                      <p className="text-xs text-gray-600 leading-relaxed">{addr.details}</p>
                      <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                        {!addr.isDefault && (
                          <button
                            type="button"
                            onClick={() => setDefaultAddress(addr.id)}
                            className="text-xs font-bold text-green-600 hover:underline"
                          >
                            Set as Default
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteAddress(addr.id)}
                          className="text-xs font-bold text-red-500 hover:underline ml-auto"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Wishlist */}
            {accountTab === 'wishlist' && (
              <div className="space-y-4">
                <h2 className="text-lg font-black text-gray-900">Your Saved Wishlist</h2>
                {wishlist.length === 0 ? (
                  <div className="bg-white rounded-3xl p-8 text-center border border-gray-200 space-y-2">
                    <div className="text-4xl">🤍</div>
                    <p className="text-sm font-bold text-gray-800">Your wishlist is empty</p>
                    <p className="text-xs text-gray-500">Tap the heart icon on any product to save it here.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                    {products
                      .filter((p) => wishlist.includes(p.id))
                      .map((p) => (
                        <div key={p.id} className="space-y-2">
                          {renderProductCard(p, false)}
                        </div>
                      ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Order History */}
            {accountTab === 'orders' && (
              <div className="space-y-3">
                <h2 className="text-lg font-black text-gray-900">Past & Active Orders</h2>
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-black text-gray-900">{order.id}</span>
                        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[11px] font-extrabold">
                          {ORDER_STEPS[order.statusIndex]}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        {order.createdAt} • {order.items.map((i) => `${i.name} (×${i.qty})`).join(', ')}
                      </p>
                      <p className="text-xs font-bold text-gray-800">
                        Total: ₹{order.grandTotal} • {order.paymentMethod}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setTrackedOrderId(order.id);
                          setActiveView('orders');
                        }}
                        className="px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-extrabold"
                      >
                        Track Live
                      </button>
                      <button
                        type="button"
                        onClick={() => handleReorder(order)}
                        className="px-3.5 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold flex items-center gap-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Reorder in 1 Click
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ================= BUILT-IN ADMIN PANEL ================= */}
        {activeView === 'admin' && (
          <section className="space-y-5">
            {!adminUnlocked ? (
              <div className="max-w-md mx-auto bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-md text-center space-y-5 my-6">
                <div className="w-14 h-14 rounded-2xl bg-gray-900 text-yellow-400 flex items-center justify-center mx-auto shadow-sm">
                  <Lock className="w-7 h-7" />
                </div>
                <div>
                  <h1 className="text-xl font-black text-gray-900">Ghar Seva Admin Panel</h1>
                  <p className="text-xs text-gray-500 mt-1">
                    Enter Admin PIN (<strong>1234</strong>) or use One-Click Demo Access to manage Nirsa orders & inventory.
                  </p>
                </div>
                <form onSubmit={handleAdminUnlock} className="space-y-3">
                  <input
                    type="password"
                    maxLength={4}
                    placeholder="Enter 4-digit PIN (1234)"
                    value={adminPinInput}
                    onChange={(e) => setAdminPinInput(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 text-center text-lg font-mono tracking-widest outline-none focus:border-green-600"
                  />
                  {adminPinError && <p className="text-xs text-red-600 font-semibold">{adminPinError}</p>}
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gray-900 hover:bg-gray-800 text-white font-extrabold text-sm"
                  >
                    Unlock with PIN
                  </button>
                </form>
                <div className="relative flex items-center justify-center">
                  <span className="text-xs text-gray-400 bg-white px-2">OR</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setAdminUnlocked(true);
                    showToast('Demo Admin Access Granted!');
                  }}
                  className="w-full py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm shadow-sm"
                >
                  ⚡ One-Click Demo Access
                </button>
              </div>
            ) : (
              <>
                {/* Admin Header */}
                <div className="bg-gray-900 text-white rounded-3xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4 shadow-md">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-yellow-400 text-gray-900 text-[10px] font-black">
                      LIVE STORE CONTROL
                    </div>
                    <h1 className="text-xl sm:text-2xl font-black mt-1">
                      Ghar Seva Nirsa — Admin Console
                    </h1>
                    <p className="text-xs text-gray-400">
                      Changes made here update the storefront and customer tracking live.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveView('home')}
                      className="px-4 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold"
                    >
                      View Storefront
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminUnlocked(false)}
                      className="px-3 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-bold"
                    >
                      Lock
                    </button>
                  </div>
                </div>

                {/* Admin Tabs */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {[
                    { id: 'dashboard', label: 'Dashboard KPIs' },
                    { id: 'products', label: `Product Manager (${products.length})` },
                    { id: 'orders', label: `Order Manager (${orders.length})` },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setAdminTab(tab.id)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold whitespace-nowrap ${
                        adminTab === tab.id
                          ? 'bg-gray-900 text-yellow-400 shadow-sm'
                          : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Admin Tab 1: Dashboard KPIs */}
                {adminTab === 'dashboard' && (
                  <div className="space-y-5">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                      {[
                        { label: 'Total Orders', value: adminStats.totalOrders, icon: Package, color: 'text-blue-600 bg-blue-50' },
                        { label: 'Total Revenue', value: `₹${adminStats.totalRevenue.toLocaleString('en-IN')}`, icon: TrendingUp, color: 'text-green-600 bg-green-50' },
                        { label: 'Active Products', value: `${adminStats.activeProducts} / ${products.length}`, icon: Store, color: 'text-purple-600 bg-purple-50' },
                        { label: 'Pending Deliveries', value: adminStats.pendingDeliveries, icon: Truck, color: 'text-orange-600 bg-orange-50' },
                      ].map((kpi, i) => {
                        const Icon = kpi.icon;
                        return (
                          <div key={i} className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200 shadow-sm">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${kpi.color}`}>
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="text-xs font-bold text-gray-500">{kpi.label}</div>
                            <div className="text-2xl font-black text-gray-900 mt-0.5">{kpi.value}</div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm space-y-3">
                      <h3 className="text-sm font-black text-gray-900">Quick Actions</h3>
                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => setAdminTab('products')}
                          className="px-4 py-2 rounded-xl bg-green-600 text-white text-xs font-extrabold"
                        >
                          + Add / Edit Products
                        </button>
                        <button
                          type="button"
                          onClick={() => setAdminTab('orders')}
                          className="px-4 py-2 rounded-xl bg-orange-500 text-white text-xs font-extrabold"
                        >
                          Manage Live Deliveries
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Admin Tab 2: Product Manager */}
                {adminTab === 'products' && (
                  <div className="space-y-5">
                    {/* Add New Product Form */}
                    <form
                      onSubmit={handleAdminAddProduct}
                      className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-4"
                    >
                      <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
                        <Plus className="w-4 h-4 text-green-600" /> Add New Product to Storefront
                      </h3>
                      <div className="grid sm:grid-cols-3 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="Product Name (e.g., Fresh Paneer)"
                          value={newProductForm.name}
                          onChange={(e) => setNewProductForm({ ...newProductForm, name: e.target.value })}
                          className="px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                        />
                        <select
                          value={newProductForm.category}
                          onChange={(e) => setNewProductForm({ ...newProductForm, category: e.target.value })}
                          className="px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                        >
                          {CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.shortName}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          required
                          placeholder="Unit (e.g., 250g, 1 Plate)"
                          value={newProductForm.unit}
                          onChange={(e) => setNewProductForm({ ...newProductForm, unit: e.target.value })}
                          className="px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                        />
                        <input
                          type="number"
                          required
                          min="1"
                          placeholder="Selling Price (₹)"
                          value={newProductForm.price}
                          onChange={(e) => setNewProductForm({ ...newProductForm, price: e.target.value })}
                          className="px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                        />
                        <input
                          type="number"
                          required
                          min="1"
                          placeholder="MRP (₹)"
                          value={newProductForm.mrp}
                          onChange={(e) => setNewProductForm({ ...newProductForm, mrp: e.target.value })}
                          className="px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                        />
                        <input
                          type="text"
                          placeholder="Emoji Icon (e.g., 🧀)"
                          value={newProductForm.emoji}
                          onChange={(e) => setNewProductForm({ ...newProductForm, emoji: e.target.value })}
                          className="px-3 py-2 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                        />
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-700">
                          <label className="flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={newProductForm.isVeg}
                              onChange={(e) => setNewProductForm({ ...newProductForm, isVeg: e.target.checked })}
                              className="accent-green-600"
                            />
                            Veg Item
                          </label>
                          <label className="flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={newProductForm.isFlashDeal}
                              onChange={(e) =>
                                setNewProductForm({ ...newProductForm, isFlashDeal: e.target.checked })
                              }
                              className="accent-orange-500"
                            />
                            Show in Flash Deals
                          </label>
                        </div>
                        <button
                          type="submit"
                          className="px-5 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold"
                        >
                          Publish Product
                        </button>
                      </div>
                    </form>

                    {/* Inventory List */}
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs sm:text-sm">
                          <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 font-bold">
                            <tr>
                              <th className="p-3">Product</th>
                              <th className="p-3">Price / MRP</th>
                              <th className="p-3">Stock</th>
                              <th className="p-3 text-right">Actions</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {products.map((p) => (
                              <tr key={p.id} className="hover:bg-gray-50/70">
                                <td className="p-3">
                                  <div className="flex items-center gap-2.5">
                                    <span className="text-2xl">{p.emoji}</span>
                                    <div>
                                      <div className="font-bold text-gray-900">{p.name}</div>
                                      <div className="text-[11px] text-gray-500">
                                        {CATEGORIES.find((c) => c.id === p.category)?.shortName} • {p.unit}
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="p-3 whitespace-nowrap">
                                  <span className="font-extrabold text-gray-900">₹{p.price}</span>{' '}
                                  <span className="text-xs text-gray-400 line-through">₹{p.mrp}</span>
                                </td>
                                <td className="p-3">
                                  <button
                                    type="button"
                                    onClick={() => handleAdminToggleStock(p.id)}
                                    className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-colors ${
                                      p.inStock
                                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                                    }`}
                                  >
                                    {p.inStock ? 'In Stock' : 'Out of Stock'}
                                  </button>
                                </td>
                                <td className="p-3 text-right whitespace-nowrap space-x-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setEditingProduct({ ...p })}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold"
                                  >
                                    <Edit3 className="w-3.5 h-3.5" /> Edit
                                  </button>
                                  {deleteConfirmId === p.id ? (
                                    <button
                                      type="button"
                                      onClick={() => handleAdminDeleteProduct(p.id)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                                    >
                                      Confirm Delete
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => setDeleteConfirmId(p.id)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 text-xs font-bold"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* Admin Tab 3: Order Manager */}
                {adminTab === 'orders' && (
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 shadow-sm space-y-3"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-black text-gray-900">{order.id}</span>
                              <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-700 text-xs font-extrabold">
                                {ORDER_STEPS[order.statusIndex]}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 mt-1">
                              <strong>{order.customerName}</strong> ({order.phone}) • {order.address}
                            </p>
                            <p className="text-xs text-gray-500 mt-0.5">
                              {order.paymentMethod} • <strong>₹{order.grandTotal}</strong> •{' '}
                              {order.items.map((i) => `${i.name} ×${i.qty}`).join(', ')}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <select
                              value={order.statusIndex}
                              onChange={(e) =>
                                handleAdminAdvanceOrder(order.id, Number(e.target.value))
                              }
                              className="px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 text-xs font-bold text-gray-800 outline-none focus:border-green-500"
                            >
                              {ORDER_STEPS.map((st, idx) => (
                                <option key={st} value={idx}>
                                  {idx + 1}. {st}
                                </option>
                              ))}
                            </select>
                            {order.statusIndex < ORDER_STEPS.length - 1 && (
                              <button
                                type="button"
                                onClick={() =>
                                  handleAdminAdvanceOrder(order.id, order.statusIndex + 1)
                                }
                                className="px-3.5 py-2 rounded-xl bg-green-600 hover:bg-green-700 text-white text-xs font-extrabold"
                              >
                                Advance → {ORDER_STEPS[order.statusIndex + 1]}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-900 text-gray-300 mt-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-green-600 text-white flex items-center justify-center">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="text-lg font-black text-white">घर Seva</div>
                <div className="text-[11px] font-semibold text-yellow-400">Your Home, Our Service</div>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Nirsa's 1st Online Market delivering fresh groceries, hot biryani & momos, stationery, and daily needs in 30–45 minutes.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Categories</h4>
            <ul className="space-y-1.5 text-xs">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => openCategoryView(cat.id)}
                    className="hover:text-yellow-400 transition-colors"
                  >
                    {cat.emoji} {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button type="button" onClick={() => setActiveView('orders')} className="hover:text-yellow-400">
                  Track Live Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveView('account');
                    setAccountTab('addresses');
                  }}
                  className="hover:text-yellow-400"
                >
                  Saved Nirsa Addresses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveView('account');
                    setAccountTab('wishlist');
                  }}
                  className="hover:text-yellow-400"
                >
                  My Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveView('admin')}
                  className="hover:text-yellow-400 text-green-400 font-semibold"
                >
                  Admin Panel (PIN: 1234)
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-white">Visit & Contact</h4>
            <div className="space-y-2 text-xs text-gray-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                <span>Vidyasagar Colony, Nirsa, Dhanbad, Jharkhand 828205</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-yellow-400 shrink-0" />
                <span>Open Daily 9:00 AM – 8:00 PM</span>
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-green-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-green-500 shrink-0" />
                <span>WhatsApp: +91 91131 00865</span>
              </a>
              <a
                href="https://instagram.com/gharsevaofficial_10"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-500 shrink-0" />
                <span>Instagram: @gharsevaofficial_10</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 py-4 px-4 text-center text-[11px] text-gray-500">
          © {new Date().getFullYear()} Ghar Seva — Nirsa, Dhanbad (828205). Made with ❤️ for our hometown.
        </div>
      </footer>

      {/* ================= MOBILE BOTTOM NAVIGATION ================= */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 shadow-lg px-2 py-1.5">
        <div className="grid grid-cols-5 gap-1">
          {[
            { id: 'home', label: 'Home', icon: Home, onClick: () => setActiveView('home') },
            {
              id: 'category',
              label: 'Categories',
              icon: LayoutGrid,
              onClick: () => openCategoryView('all'),
            },
            {
              id: 'cart',
              label: 'Cart',
              icon: ShoppingCart,
              badge: totalCartCount,
              onClick: () => setCartOpen(true),
            },
            { id: 'orders', label: 'Orders', icon: Package, onClick: () => setActiveView('orders') },
            {
              id: 'account',
              label: 'Account',
              icon: User,
              onClick: () => (user ? setActiveView('account') : setAuthModalOpen(true)),
            },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`relative flex flex-col items-center justify-center py-1 rounded-xl transition-colors ${
                  isActive ? 'text-green-600 bg-green-50' : 'text-gray-500'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-bold mt-0.5">{item.label}</span>
                {item.badge > 0 && (
                  <span className="absolute top-0.5 right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-orange-500 text-white text-[10px] font-black flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* ================= PRODUCT DETAIL MODAL ================= */}
      {activeProduct && (
        <div
          onClick={() => setActiveProductId(null)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className={`relative bg-gradient-to-br ${activeProduct.accent} p-8 flex items-center justify-center`}>
              <button
                type="button"
                onClick={() => setActiveProductId(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-sm"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
              <span className="text-8xl drop-shadow-sm">{activeProduct.emoji}</span>
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                {activeProduct.isFood && <VegBadge isVeg={activeProduct.isVeg} />}
                <DiscountBadge price={activeProduct.price} mrp={activeProduct.mrp} />
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 text-xs font-bold text-gray-800">
                  <Clock className="w-3.5 h-3.5 text-green-600" /> 30–45 mins in Nirsa
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-green-700 uppercase">
                    {CATEGORIES.find((c) => c.id === activeProduct.category)?.name}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-black text-gray-900 mt-0.5">
                    {activeProduct.name}
                  </h2>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                    <span className="font-bold text-gray-700">{activeProduct.unit}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-green-100 text-green-800 font-bold">
                      {activeProduct.rating.toFixed(1)} <Star className="w-3 h-3 fill-green-700" /> ({activeProduct.reviewsCount})
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleWishlist(activeProduct.id)}
                  className="p-2.5 rounded-full border border-gray-200 hover:bg-red-50"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      wishlist.includes(activeProduct.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'
                    }`}
                  />
                </button>
              </div>

              {/* Price & Add Control */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black text-gray-900">₹{activeProduct.price}</span>
                    {activeProduct.mrp > activeProduct.price && (
                      <span className="text-sm text-gray-400 line-through">MRP ₹{activeProduct.mrp}</span>
                    )}
                  </div>
                  {activeProduct.mrp > activeProduct.price && (
                    <p className="text-xs font-bold text-green-600">
                      You save ₹{activeProduct.mrp - activeProduct.price} on this item!
                    </p>
                  )}
                </div>

                {!activeProduct.inStock ? (
                  <span className="px-4 py-2 rounded-xl bg-red-100 text-red-700 text-xs font-extrabold">
                    Currently Out of Stock
                  </span>
                ) : (cart[activeProduct.id] || 0) === 0 ? (
                  <button
                    type="button"
                    onClick={() => addToCart(activeProduct)}
                    className="px-6 py-2.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm shadow-sm"
                  >
                    + Add to Cart
                  </button>
                ) : (
                  <div className="inline-flex items-center rounded-xl bg-green-600 text-white shadow-sm overflow-hidden">
                    <button
                      type="button"
                      onClick={() => updateCartQty(activeProduct.id, -1)}
                      className="px-3.5 py-2.5 hover:bg-green-700"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-4 text-sm font-black">{cart[activeProduct.id]}</span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(activeProduct.id, 1)}
                      className="px-3.5 py-2.5 hover:bg-green-700"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Description */}
              <div>
                <h3 className="text-xs font-black uppercase text-gray-500 mb-1">Product Details</h3>
                <p className="text-sm text-gray-700 leading-relaxed">{activeProduct.description}</p>
              </div>

              {/* Customer Reviews */}
              <div>
                <h3 className="text-xs font-black uppercase text-gray-500 mb-2">
                  Nirsa Customer Reviews
                </h3>
                <div className="space-y-2">
                  {(activeProduct.reviews || []).length > 0 ? (
                    activeProduct.reviews.map((rev, i) => (
                      <div key={i} className="p-3 rounded-xl bg-gray-50 border border-gray-100 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-gray-900">
                            {rev.user} <span className="text-gray-400 font-normal">• {rev.area}</span>
                          </span>
                          <span className="text-green-700 font-bold">{'★'.repeat(rev.rating)}</span>
                        </div>
                        <p className="text-gray-600">{rev.text}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500">Freshly listed on Ghar Seva — be the first to review!</p>
                  )}
                </div>
              </div>

              {/* Similar Products */}
              {similarProducts.length > 0 && (
                <div>
                  <h3 className="text-xs font-black uppercase text-gray-500 mb-2.5">Similar Products</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {similarProducts.map((sp) => (
                      <button
                        key={sp.id}
                        type="button"
                        onClick={() => setActiveProductId(sp.id)}
                        className="p-2.5 rounded-xl border border-gray-200 hover:border-green-500 text-left transition-all bg-white"
                      >
                        <div className="text-3xl mb-1">{sp.emoji}</div>
                        <div className="text-xs font-bold text-gray-900 line-clamp-1">{sp.name}</div>
                        <div className="text-xs font-extrabold text-green-700 mt-0.5">₹{sp.price}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= SLIDE-OUT CART DRAWER ================= */}
      {cartOpen && (
        <div
          onClick={() => setCartOpen(false)}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-gray-900">Your Ghar Seva Cart</h2>
                <p className="text-xs text-green-700 font-semibold">
                  Delivering to Nirsa (828205) in 30–45 mins
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Delivery Progress Bar */}
            {cartItems.length > 0 && (
              <div className="px-4 py-3 bg-emerald-50 border-b border-emerald-100 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  {billSummary.amountForFreeDelivery > 0 ? (
                    <span className="text-emerald-800">
                      Add <strong>₹{billSummary.amountForFreeDelivery}</strong> more for{' '}
                      <span className="text-green-600">FREE Delivery</span>
                    </span>
                  ) : (
                    <span className="text-green-700 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Yay! FREE Delivery Unlocked in Nirsa!
                    </span>
                  )}
                  <span className="text-emerald-700">{billSummary.freeDeliveryProgress}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-emerald-200 overflow-hidden">
                  <div
                    className="h-full bg-green-600 transition-all duration-300"
                    style={{ width: `${billSummary.freeDeliveryProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <div className="text-6xl">🛒</div>
                  <h3 className="text-base font-black text-gray-900">Your cart is empty</h3>
                  <p className="text-xs text-gray-500">
                    Add fresh veggies, hot biryani, momos, or stationery to get started!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      openCategoryView('all');
                    }}
                    className="px-5 py-2.5 rounded-xl bg-green-600 text-white text-xs font-extrabold"
                  >
                    Browse Products
                  </button>
                </div>
              ) : (
                <>
                  {/* Items List */}
                  <div className="space-y-2.5">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 rounded-2xl border border-gray-200 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.accent} flex items-center justify-center text-2xl shrink-0`}>
                            {item.emoji}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-gray-900 truncate">{item.name}</div>
                            <div className="text-[11px] text-gray-500">{item.unit}</div>
                            <div className="text-xs font-black text-gray-900 mt-0.5">
                              ₹{item.price * item.qty}{' '}
                              {item.mrp > item.price && (
                                <span className="text-[11px] text-gray-400 font-normal line-through">
                                  ₹{item.mrp * item.qty}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="inline-flex items-center rounded-lg bg-green-600 text-white shrink-0">
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, -1)}
                            className="px-2 py-1.5 hover:bg-green-700 rounded-l-lg"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-extrabold">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQty(item.id, 1)}
                            className="px-2 py-1.5 hover:bg-green-700 rounded-r-lg"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Promo Code Box */}
                  <div className="p-3.5 rounded-2xl bg-yellow-50/70 border border-yellow-200 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-gray-800 flex items-center gap-1">
                        <Tag className="w-3.5 h-3.5 text-orange-500" /> Apply Promo Code
                      </span>
                      {appliedCoupon && (
                        <button
                          type="button"
                          onClick={() => {
                            setAppliedCoupon(null);
                            setCouponFeedback(null);
                          }}
                          className="text-[11px] font-bold text-red-600 hover:underline"
                        >
                          Remove {appliedCoupon}
                        </button>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Enter NIRSA10 or FIRST50"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        className="flex-1 px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold uppercase outline-none focus:border-green-500"
                      />
                      <button
                        type="button"
                        onClick={() => applyCoupon()}
                        className="px-4 py-2 rounded-xl bg-gray-900 hover:bg-gray-800 text-yellow-400 text-xs font-extrabold"
                      >
                        Apply
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => applyCoupon('NIRSA10')}
                        className="px-2.5 py-1 rounded-lg bg-white border border-dashed border-green-500 text-[11px] font-bold text-green-700 hover:bg-green-50"
                      >
                        NIRSA10 (10% OFF)
                      </button>
                      <button
                        type="button"
                        onClick={() => applyCoupon('FIRST50')}
                        className="px-2.5 py-1 rounded-lg bg-white border border-dashed border-orange-500 text-[11px] font-bold text-orange-700 hover:bg-orange-50"
                      >
                        FIRST50 (₹50 OFF on ₹249+)
                      </button>
                    </div>
                    {couponFeedback && (
                      <p
                        className={`text-[11px] font-bold ${
                          couponFeedback.type === 'error' ? 'text-red-600' : 'text-green-700'
                        }`}
                      >
                        {couponFeedback.text}
                      </p>
                    )}
                  </div>

                  {/* Transparent Bill Summary */}
                  <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2 text-xs">
                    <h4 className="font-black text-gray-900 uppercase tracking-wide text-[11px]">
                      Bill Summary
                    </h4>
                    <div className="flex justify-between text-gray-600">
                      <span>Item Total</span>
                      <span className="font-bold text-gray-900">₹{billSummary.itemTotal}</span>
                    </div>
                    <div className="flex justify-between text-green-700">
                      <span>MRP Savings</span>
                      <span className="font-bold">-₹{billSummary.mrpSavings}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Delivery Fee (Nirsa)</span>
                      <span className="font-bold text-green-700">
                        {billSummary.deliveryFee === 0 ? 'FREE' : `₹${billSummary.deliveryFee}`}
                      </span>
                    </div>
                    {billSummary.couponDiscount > 0 && (
                      <div className="flex justify-between text-green-700 font-bold">
                        <span>Coupon Discount ({appliedCoupon})</span>
                        <span>-₹{billSummary.couponDiscount}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm font-black text-gray-900 pt-2 border-t border-gray-200">
                      <span>Grand Total</span>
                      <span>₹{billSummary.grandTotal}</span>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Checkout CTA */}
            {cartItems.length > 0 && (
              <div className="p-4 border-t border-gray-200 bg-white space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setCartOpen(false);
                    setCheckoutOpen(true);
                  }}
                  className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm flex items-center justify-between px-5 shadow-md transition-all"
                >
                  <span>Proceed to Checkout</span>
                  <span className="flex items-center gap-1">
                    ₹{billSummary.grandTotal} <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppOrder}
                  className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-green-700 border border-green-300 font-extrabold text-xs flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" /> Order Directly on WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================= MULTI-METHOD CHECKOUT MODAL ================= */}
      {checkoutOpen && (
        <div
          onClick={() => setCheckoutOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-5 sm:p-6 space-y-5"
          >
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <div>
                <h2 className="text-xl font-black text-gray-900">Secure Checkout — Nirsa</h2>
                <p className="text-xs text-gray-500">
                  {totalCartCount} item(s) • Grand Total: <strong className="text-green-700">₹{billSummary.grandTotal}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Step 1: Select Nirsa Delivery Address */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase text-gray-500">1. Delivery Address (PIN 828205)</h3>
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutOpen(false);
                    setActiveView('account');
                    setAccountTab('addresses');
                    setShowAddressForm(true);
                  }}
                  className="text-xs font-bold text-green-600 hover:underline"
                >
                  + Add New
                </button>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {addresses.map((addr) => (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selectedAddressId === addr.id
                        ? 'border-green-600 bg-green-50 ring-1 ring-green-200'
                        : 'border-gray-200 hover:border-green-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-gray-900">
                        {addr.label} • {addr.landmark}
                      </span>
                      {selectedAddressId === addr.id && (
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      )}
                    </div>
                    <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">{addr.details}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: 4 Payment & Order Methods */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase text-gray-500">2. Choose Payment Method</h3>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'upi', label: 'UPI / QR', icon: Smartphone },
                  { id: 'card', label: 'Credit / Debit', icon: CreditCard },
                  { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
                ].map((m) => {
                  const Icon = m.icon;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setPaymentMethod(m.id)}
                      className={`p-3 rounded-2xl border flex flex-col items-center gap-1.5 text-xs font-extrabold transition-all ${
                        paymentMethod === m.id
                          ? 'border-green-600 bg-green-50 text-green-800 shadow-sm'
                          : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Method 1: UPI Details */}
              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 grid sm:grid-cols-2 gap-4 items-center">
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-gray-700">Select UPI App</div>
                    <div className="flex gap-2">
                      {['GPay', 'PhonePe', 'Paytm'].map((app) => (
                        <button
                          key={app}
                          type="button"
                          onClick={() => setUpiApp(app)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-extrabold border ${
                            upiApp === app
                              ? 'bg-green-600 text-white border-green-600'
                              : 'bg-white text-gray-700 border-gray-200'
                          }`}
                        >
                          {app}
                        </button>
                      ))}
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">
                        Enter Your UPI ID
                      </label>
                      <input
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:border-green-500"
                      />
                    </div>
                  </div>
                  <FakeUpiQr amount={billSummary.grandTotal} upiId={upiId} />
                </div>
              )}

              {/* Method 2: Credit / Debit Card */}
              {paymentMethod === 'card' && (
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">Card Number</label>
                    <input
                      type="text"
                      maxLength={19}
                      placeholder="4532 8910 2234 5678"
                      value={cardDetails.number}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
                        const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
                        setCardDetails({ ...cardDetails, number: formatted });
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm font-mono outline-none focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      placeholder="Name on Card"
                      value={cardDetails.name}
                      onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:border-green-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        maxLength={5}
                        placeholder="08/29"
                        value={cardDetails.expiry}
                        onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:border-green-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-500 mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        placeholder="•••"
                        value={cardDetails.cvv}
                        onChange={(e) =>
                          setCardDetails({ ...cardDetails, cvv: e.target.value.replace(/\D/g, '') })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm outline-none focus:border-green-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Method 3: COD */}
              {paymentMethod === 'cod' && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center gap-3 text-xs text-amber-900">
                  <Banknote className="w-6 h-6 text-amber-600 shrink-0" />
                  <div>
                    <strong>Cash on Delivery Selected:</strong> Pay ₹{billSummary.grandTotal} via cash or UPI QR when our Ghar Seva rider reaches your doorstep in Nirsa.
                  </div>
                </div>
              )}
            </div>

            {checkoutError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
                {checkoutError}
              </div>
            )}

            {/* Final Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="flex-1 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm shadow-md transition-colors"
              >
                Place Order • ₹{billSummary.grandTotal}
              </button>
              <button
                type="button"
                onClick={handleWhatsAppOrder}
                className="py-3 px-4 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-green-700 border border-green-400 font-extrabold text-xs flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" /> Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= AUTH LOGIN / SIGNUP MODAL ================= */}
      {authModalOpen && (
        <div
          onClick={() => setAuthModalOpen(false)}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-5"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-gray-900">Login / Sign Up</h2>
                <p className="text-xs text-gray-500">Ghar Seva — Nirsa's 1st Online Market</p>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-gray-100 rounded-xl">
              <button
                type="button"
                onClick={() => setAuthMode('phone')}
                className={`py-2 rounded-lg text-xs font-extrabold transition-all ${
                  authMode === 'phone' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'
                }`}
              >
                Phone Number
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('email')}
                className={`py-2 rounded-lg text-xs font-extrabold transition-all ${
                  authMode === 'email' ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500'
                }`}
              >
                Email Login
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g., Aman Verma"
                  value={authForm.name}
                  onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                />
              </div>
              {authMode === 'phone' ? (
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Mobile Number (+91)</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="10-digit mobile number"
                    value={authForm.phone}
                    onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                  />
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={authForm.email}
                      onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">Password</label>
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={authForm.password}
                      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-green-500"
                    />
                  </div>
                </>
              )}
              {authError && <p className="text-xs font-bold text-red-600">{authError}</p>}
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-extrabold text-sm shadow-sm"
              >
                Continue to Ghar Seva
              </button>
            </form>

            <button
              type="button"
              onClick={handleGuestLogin}
              className="w-full py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-xs"
            >
              Continue as Guest →
            </button>
          </div>
        </div>
      )}

      {/* ================= ADMIN EDIT PRODUCT MODAL ================= */}
      {editingProduct && (
        <div
          onClick={() => setEditingProduct(null)}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAdminUpdateProduct}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-gray-900">Edit Product</h3>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">Selling Price (₹)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={editingProduct.price}
                    onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-600 mb-1">MRP (₹)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={editingProduct.mrp}
                    onChange={(e) => setEditingProduct({ ...editingProduct, mrp: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">Weight / Unit</label>
                <input
                  type="text"
                  required
                  value={editingProduct.unit}
                  onChange={(e) => setEditingProduct({ ...editingProduct, unit: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs font-bold text-gray-700">
                <input
                  type="checkbox"
                  checked={editingProduct.isFlashDeal}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, isFlashDeal: e.target.checked })
                  }
                  className="accent-orange-500"
                />
                Feature in Flash Deals of the Day
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-4 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-green-600 text-white text-xs font-extrabold"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}