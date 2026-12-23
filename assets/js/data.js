/* =========================================================
   MyStore — Local Catalog Data (Phase 1 Frontend)
   9 Categories + Bidupur Grocery Products
   Baad mein backend connect hone par api/products.php use hoga
   ========================================================= */

window.MYSTORE_CONFIG = {
  appName: "MyStore",
  location: "Bidupur, Vaishali, Bihar",
  pincode: "844503",
  deliveryEta: "10–15 mins",
  timing: "6 AM – 9 PM Daily",
  freeDeliveryMin: 449,
  deliveryCharge: 25
};

window.MYSTORE_CATEGORIES = [
  { id: "aata-rice-dal", name: "Aata, Rice & Dal", icon: "🌾", color: "#fff8e1" },
  { id: "oil-ghee", name: "Oil & Ghee", icon: "🛢️", color: "#fff3e0" },
  { id: "masala-spices", name: "Masala & Spices", icon: "🌶️", color: "#ffebee" },
  { id: "snacks-biscuits", name: "Snacks & Biscuits", icon: "🍪", color: "#f3e5f5" },
  { id: "cold-drinks", name: "Cold Drinks & Juices", icon: "🥤", color: "#e3f2fd" },
  { id: "dairy-bread-eggs", name: "Dairy, Bread & Eggs", icon: "🥛", color: "#e8f5e9" },
  { id: "household-cleaning", name: "Household & Cleaning", icon: "🧼", color: "#e0f7fa" },
  { id: "personal-care", name: "Personal Care & Beauty", icon: "🧴", color: "#fce4ec" },
  { id: "baby-care", name: "Baby Care", icon: "🍼", color: "#ede7f6" }
];

window.MYSTORE_PRODUCTS = [
  // Aata, Rice & Dal
  {
    id: 101,
    catId: "aata-rice-dal",
    name: "Aashirvaad Shudh Chakki Atta",
    unit: "5 kg",
    price: 235,
    mrp: 265,
    icon: "🌾",
    badge: "11% OFF",
    popular: true,
    desc: "100% pure whole wheat chakki atta for soft and fluffy rotis. Freshly stocked in Bidupur."
  },
  {
    id: 102,
    catId: "aata-rice-dal",
    name: "India Gate Basmati Rice",
    unit: "1 kg",
    price: 112,
    mrp: 135,
    icon: "🍚",
    badge: "17% OFF",
    popular: true,
    desc: "Long grain aromatic basmati rice, ideal for daily meals, pulao, and biryani."
  },
  {
    id: 103,
    catId: "aata-rice-dal",
    name: "Tata Sampann Toor Dal (Arhar)",
    unit: "1 kg",
    price: 178,
    mrp: 205,
    icon: "🥣",
    badge: "13% OFF",
    popular: true,
    desc: "Unpolished toor dal rich in protein and natural taste."
  },
  {
    id: 104,
    catId: "aata-rice-dal",
    name: "Fortune Besan (Chana)",
    unit: "500 g",
    price: 58,
    mrp: 68,
    icon: "🟡",
    badge: "15% OFF",
    popular: false,
    desc: "Fine gram flour made from pure chana dal, perfect for pakoras and sweets."
  },

  // Oil & Ghee
  {
    id: 201,
    catId: "oil-ghee",
    name: "Fortune Sunlite Refined Oil",
    unit: "1 L",
    price: 138,
    mrp: 165,
    icon: "🫗",
    badge: "16% OFF",
    popular: true,
    desc: "Light and healthy refined sunflower oil enriched with vitamins."
  },
  {
    id: 202,
    catId: "oil-ghee",
    name: "Fortune Kachi Ghani Mustard Oil",
    unit: "1 L",
    price: 162,
    mrp: 190,
    icon: "🛢️",
    badge: "15% OFF",
    popular: true,
    desc: "Strong aroma pure sarson ka tel, ideal for traditional Bihari cooking."
  },
  {
    id: 203,
    catId: "oil-ghee",
    name: "Amul Pure Cow Ghee",
    unit: "500 ml",
    price: 335,
    mrp: 360,
    icon: "🧈",
    badge: "7% OFF",
    popular: false,
    desc: "Rich, granular pure desi ghee with authentic taste and aroma."
  },

  // Masala & Spices
  {
    id: 301,
    catId: "masala-spices",
    name: "Everest Haldi (Turmeric) Powder",
    unit: "200 g",
    price: 68,
    mrp: 80,
    icon: "🟨",
    badge: "15% OFF",
    popular: true,
    desc: "Pure turmeric powder with rich colour and natural flavour."
  },
  {
    id: 302,
    catId: "masala-spices",
    name: "MDH Deggi Mirch Powder",
    unit: "100 g",
    price: 82,
    mrp: 95,
    icon: "🌶️",
    badge: "14% OFF",
    popular: false,
    desc: "Mildly spicy red chilli powder for bright colour in curries."
  },
  {
    id: 303,
    catId: "masala-spices",
    name: "Tata Salt Iodized",
    unit: "1 kg",
    price: 28,
    mrp: 30,
    icon: "🧂",
    badge: "7% OFF",
    popular: true,
    desc: "Desh ka namak — vacuum evaporated iodized salt for everyday cooking."
  },

  // Snacks & Biscuits
  {
    id: 401,
    catId: "snacks-biscuits",
    name: "Parle-G Gold Biscuits",
    unit: "250 g",
    price: 28,
    mrp: 30,
    icon: "🍪",
    badge: "7% OFF",
    popular: true,
    desc: "Classic crunchy glucose biscuits perfect with morning chai."
  },
  {
    id: 402,
    catId: "snacks-biscuits",
    name: "Haldiram's Aloo Bhujia",
    unit: "200 g",
    price: 52,
    mrp: 60,
    icon: "🥨",
    badge: "13% OFF",
    popular: true,
    desc: "Crispy spiced potato sev namkeen for tea-time snacking."
  },
  {
    id: 403,
    catId: "snacks-biscuits",
    name: "Maggi 2-Minute Noodles",
    unit: "280 g (4 pack)",
    price: 54,
    mrp: 60,
    icon: "🍜",
    badge: "10% OFF",
    popular: true,
    desc: "India's favourite masala instant noodles pack of 4."
  },

  // Cold Drinks & Juices
  {
    id: 501,
    catId: "cold-drinks",
    name: "Coca-Cola Soft Drink",
    unit: "750 ml",
    price: 40,
    mrp: 45,
    icon: "🥤",
    badge: "11% OFF",
    popular: true,
    desc: "Chilled fizzy cola drink delivered fast to your doorstep."
  },
  {
    id: 502,
    catId: "cold-drinks",
    name: "Frooti Mango Drink",
    unit: "600 ml",
    price: 38,
    mrp: 40,
    icon: "🥭",
    badge: "5% OFF",
    popular: false,
    desc: "Refreshing mango drink made from real mango pulp."
  },
  {
    id: 503,
    catId: "cold-drinks",
    name: "Sprite Lime Flavoured",
    unit: "750 ml",
    price: 40,
    mrp: 45,
    icon: "🍾",
    badge: "11% OFF",
    popular: false,
    desc: "Crisp lemon-lime sparkling beverage."
  },

  // Dairy, Bread & Eggs
  {
    id: 601,
    catId: "dairy-bread-eggs",
    name: "Sudha Shakti Fresh Milk",
    unit: "500 ml",
    price: 27,
    mrp: 28,
    icon: "🥛",
    badge: "FRESH",
    popular: true,
    desc: "Fresh toned milk delivered cold every morning in Bidupur."
  },
  {
    id: 602,
    catId: "dairy-bread-eggs",
    name: "Harvest Gold White Bread",
    unit: "400 g",
    price: 40,
    mrp: 45,
    icon: "🍞",
    badge: "11% OFF",
    popular: false,
    desc: "Soft and fresh sliced white bread for breakfast."
  },
  {
    id: 603,
    catId: "dairy-bread-eggs",
    name: "Farm Fresh Eggs",
    unit: "6 pcs",
    price: 44,
    mrp: 52,
    icon: "🥚",
    badge: "15% OFF",
    popular: false,
    desc: "Clean, protein-rich white eggs packed safely."
  },

  // Household & Cleaning
  {
    id: 701,
    catId: "household-cleaning",
    name: "Surf Excel Easy Wash Detergent",
    unit: "1 kg",
    price: 132,
    mrp: 150,
    icon: "🧺",
    badge: "12% OFF",
    popular: true,
    desc: "Removes tough stains easily with a fresh fragrance."
  },
  {
    id: 702,
    catId: "household-cleaning",
    name: "Vim Dishwash Gel Lemon",
    unit: "500 ml",
    price: 98,
    mrp: 115,
    icon: "🍋",
    badge: "15% OFF",
    popular: false,
    desc: "Power of 100 lemons for grease-free sparkling utensils."
  },
  {
    id: 703,
    catId: "household-cleaning",
    name: "Harpic Toilet Cleaner",
    unit: "500 ml",
    price: 95,
    mrp: 109,
    icon: "🧼",
    badge: "13% OFF",
    popular: false,
    desc: "Kills germs and removes tough stains effectively."
  },

  // Personal Care & Beauty
  {
    id: 801,
    catId: "personal-care",
    name: "Dettol Original Bath Soap",
    unit: "3 x 125 g",
    price: 142,
    mrp: 165,
    icon: "🧴",
    badge: "14% OFF",
    popular: false,
    desc: "Trusted germ protection bath soap combo pack."
  },
  {
    id: 802,
    catId: "personal-care",
    name: "Colgate Strong Teeth Toothpaste",
    unit: "200 g",
    price: 108,
    mrp: 125,
    icon: "🪥",
    badge: "14% OFF",
    popular: true,
    desc: "Calcium boost formula for strong teeth and fresh breath."
  },

  // Baby Care
  {
    id: 901,
    catId: "baby-care",
    name: "Pampers Active Baby Diapers (M)",
    unit: "18 pcs",
    price: 299,
    mrp: 350,
    icon: "🍼",
    badge: "15% OFF",
    popular: false,
    desc: "Soft cotton-like comfort with up to 12 hours dryness."
  },
  {
    id: 902,
    catId: "baby-care",
    name: "Johnson's Baby Soap",
    unit: "100 g",
    price: 68,
    mrp: 75,
    icon: "👶",
    badge: "9% OFF",
    popular: false,
    desc: "Gentle moisturising soap specially made for baby's delicate skin."
  }
];