import { Dish } from "./types";

export const categories = [
  "All",
  "Popular",
  "Main Meals",
  "Snacks",
  "Sides",
  "Hot Drinks",
  "Cold Drinks",
  "Cocktails",
  "Vegetarian",
];

export const dishes: Dish[] = [

  // ================= MAIN MEALS =================

  {
    id:1,
    name:"Isombe & Brochette",
    description:"Traditional cassava leaves served with grilled beef brochette.",
    image:"/images/order/isombee.png",
    price:15.50,
    category:"Main Meals",
    tags:["Popular","Chef's Choice"],
    popular:true,
    vegetarian:false,
    available:true,
    ingredients:["Isombe","Brochette","Onions","Garlic"],
    nutrition:{
      calories:"650 kcal",
      protein:"32 g",
      carbs:"48 g",
      fat:"25 g"
    }
  },

  {
    id:2,
    name:"Isombe & Ubugari",
    description:"Traditional cassava leaves with fresh Ubugari.",
    image:"/images/order/isombe-ubugari.png",
    price:15.35,
    category:"Main Meals",
    tags:["Traditional"],
    popular:false,
    vegetarian:true,
    available:true,
    ingredients:["Isombe","Ubugari"],
    nutrition:{
      calories:"610 kcal",
      protein:"16 g",
      carbs:"67 g",
      fat:"17 g"
    }
  },

  {
    id:3,
    name:"Imyumbati n'Ibishyimbo",
    description:"Cassava served with slow cooked beans.",
    image:"/images/order/imyumbati-beans.png",
    price:20.99,
    category:"Main Meals",
    tags:["Vegetarian"],
    popular:true,
    vegetarian:true,
    available:true,
    ingredients:["Cassava","Beans"],
    nutrition:{
      calories:"540 kcal",
      protein:"17 g",
      carbs:"70 g",
      fat:"9 g"
    }
  },

  {
    id:4,
    name:"Ibijumba & Ibishyimbo bigeretse",
    description:"Classic Rwandan rice served with beans.",
    image:"/images/order/ibijumba.png",
    price:17.89,
    category:"Main Meals",
    tags:["Vegetarian"],
    popular:false,
    vegetarian:true,
    available:true,
    ingredients:["Rice","Beans"],
    nutrition:{
      calories:"560 kcal",
      protein:"18 g",
      carbs:"74 g",
      fat:"8 g"
    }
  },

  {
    id:5,
    name:"Agatogo",
    description:"Steamed plantain with beef stew.",
    image:"/images/order/agatogo.jpg",
    price:25,
    category:"Main Meals",
    tags:["Chef's Choice"],
    popular:true,
    vegetarian:false,
    available:true,
    ingredients:["Matoke","Beef"],
    nutrition:{
      calories:"640 kcal",
      protein:"30 g",
      carbs:"55 g",
      fat:"24 g"
    }
  },

  {
    id:6,
    name:"Brochette n'Igitoki cg Ikirayi",
    description:"Tender grilled goat brochettes with fries.",
    image:"/images/order/brochete-igitoki.png",
    price:12.00,
    category:"Main Meals",
    tags:["Popular"],
    popular:true,
    vegetarian:false,
    available:true,
    ingredients:["Goat","Potatoes"],
    nutrition:{
      calories:"720 kcal",
      protein:"36 g",
      carbs:"48 g",
      fat:"34 g"
    }
  },

  // ================= SNACKS =================

  {
    id:7,
    name:"Ibiraha",
    description:"Fresh handmade Potato sambusa.",
    image:"/images/order/sambusa.png",
    price:2.50,
    category:"Snacks",
    tags:["Popular"],
    popular:true,
    vegetarian:false,
    available:true,
    ingredients:["Potato","Flour"],
    nutrition:{
      calories:"220 kcal",
      protein:"11 g",
      carbs:"23 g",
      fat:"10 g"
    }
  },

  {
    id:8,
    name:"Vegetable Sambusa",
    description:"Fresh vegetable sambusa.",
    image:"/images/order/vegetable sambusa.jpg",
    price:3.00,
    category:"Snacks",
    tags:["Vegetarian"],
    popular:false,
    vegetarian:true,
    available:true,
    ingredients:["Vegetables"],
    nutrition:{
      calories:"200 kcal",
      protein:"6 g",
      carbs:"24 g",
      fat:"8 g"
    }
  },

  {
    id:9,
    name:"Chapati",
    description:"Soft homemade chapati.",
    image:"/images/order/chapati.png",
    price:2.00,
    category:"Snacks",
    tags:["Popular"],
    popular:true,
    vegetarian:true,
    available:true,
    ingredients:["Flour"],
    nutrition:{
      calories:"260 kcal",
      protein:"8 g",
      carbs:"38 g",
      fat:"8 g"
    }
  },

  {
    id:10,
    name:"Amandazi",
    description:"Traditional Rwandan doughnuts.",
    image:"/images/order/amandazi.png",
    price:1.50,
    category:"Snacks",
    tags:["Sweet"],
    popular:true,
    vegetarian:true,
    available:true,
    ingredients:["Flour","Sugar"],
    nutrition:{
      calories:"240 kcal",
      protein:"4 g",
      carbs:"39 g",
      fat:"8 g"
    }
  },
  // ================= TRADITIONAL DRINKS =================

{
  id: 11,
  name: "Ikivuguto",
  description: "Traditional fermented milk enjoyed across Rwanda.",
  image: "/images/order/ikivuguto.jpg",
  price: 3.50,
  category: "Traditional Drinks",
  tags: ["Traditional", "Popular"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Fresh Milk", "Natural Cultures"],
  nutrition: {
    calories: "180 kcal",
    protein: "8 g",
    carbs: "12 g",
    fat: "10 g"
  }
},

{
  id: 12,
  name: "Icyayi Gisanzwe",
  description: "Traditional hot black tea served the Rwandan way.",
  image: "/images/order/black-tea.jpg",
  price: 2.50,
  category: "Hot Drinks",
  tags: ["Traditional"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Black Tea", "Water", "Sugar"],
  nutrition: {
    calories: "25 kcal",
    protein: "0 g",
    carbs: "6 g",
    fat: "0 g"
  }
},

{
  id: 13,
  name: "Icyayi na Tangawizi",
  description: "Fresh ginger tea prepared with authentic Rwandan flavour.",
  image: "/images/order/icyayi-na-tangawizi.jpg",
  price: 3.20,
  category: "Hot Drinks",
  tags: ["Traditional", "Popular"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Black Tea", "Fresh Ginger", "Sugar"],
  nutrition: {
    calories: "35 kcal",
    protein: "0 g",
    carbs: "8 g",
    fat: "0 g"
  }
},

{
  id: 14,
  name: "African Tea",
  description: "Creamy milk tea prepared in the traditional East African style.",
  image: "/images/order/african-tea.jpg",
  price: 2.50,
  category: "Hot Drinks",
  tags: ["Traditional"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Milk", "Black Tea", "Sugar"],
  nutrition: {
    calories: "150 kcal",
    protein: "5 g",
    carbs: "18 g",
    fat: "6 g"
  }
},

{
  id: 15,
  name: "Rwandan Coffee",
  description: "Premium freshly brewed coffee made from Rwandan coffee beans.",
  image: "/images/order/icyayi-cyu-rwanda.jpg",
  price: 5.99,
  category: "Hot Drinks",
  tags: ["Traditional"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Rwandan Coffee Beans", "Water"],
  nutrition: {
    calories: "5 kcal",
    protein: "0 g",
    carbs: "0 g",
    fat: "0 g"
  }
},

// ================= COLD DRINKS =================

{
  id: 16,
  name: "Passion Fruit Juice",
  description: "Freshly prepared passion fruit juice.",
  image: "/images/order/passion-juice.jpg",
  price: 3.80,
  category: "Cold Drinks",
  tags: ["Fresh", "Popular"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Passion Fruit", "Water", "Sugar"],
  nutrition: {
    calories: "110 kcal",
    protein: "1 g",
    carbs: "27 g",
    fat: "0 g"
  }
},

{
  id: 17,
  name: "Mango Juice",
  description: "Refreshing fresh mango juice.",
  image: "/images/order/mango-juice.jpg",
  price: 3.80,
  category: "Cold Drinks",
  tags: ["Fresh"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Fresh Mango"],
  nutrition: {
    calories: "120 kcal",
    protein: "1 g",
    carbs: "30 g",
    fat: "0 g"
  }
},

{
  id: 18,
  name: "Pineapple Juice",
  description: "Fresh tropical pineapple juice.",
  image: "/images/order/pineapple-juice.jpg",
  price: 3.80,
  category: "Cold Drinks",
  tags: ["Fresh"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Fresh Pineapple"],
  nutrition: {
    calories: "115 kcal",
    protein: "1 g",
    carbs: "28 g",
    fat: "0 g"
  }
},

{
  id: 19,
  name: "Orange Juice",
  description: "Freshly squeezed orange juice.",
  image: "/images/order/orange-juice.jpg",
  price: 3.80,
  category: "Cold Drinks",
  tags: ["Fresh"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Fresh Oranges"],
  nutrition: {
    calories: "110 kcal",
    protein: "2 g",
    carbs: "25 g",
    fat: "0 g"
  }
},

{
  id: 20,
  name: "Watermelon Juice",
  description: "Fresh watermelon juice served chilled.",
  image: "/images/order/watermelon-juice.jpg",
  price: 3.80,
  category: "Cold Drinks",
  tags: ["Fresh"],
  popular: false,
  vegetarian: true,
  available: true,
  ingredients: ["Watermelon"],
  nutrition: {
    calories: "90 kcal",
    protein: "1 g",
    carbs: "21 g",
    fat: "0 g"
  }
},

{
  id: 21,
  name: "Coca-Cola",
  description: "Classic Coca-Cola served ice cold.",
  image: "/images/order/cocacola.jpg",
  price: 2.80,
  category: "Cold Drinks",
  tags: ["Soft Drink"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Carbonated Soft Drink"],
  nutrition: {
    calories: "139 kcal",
    protein: "0 g",
    carbs: "35 g",
    fat: "0 g"
  }
},

{
  id: 22,
  name: "Fanta Orange",
  description: "Refreshing orange-flavoured soft drink.",
  image: "/images/order/fanta-orange.jpg",
  price: 3.50,
  category: "Cold Drinks",
  tags: ["Soft Drink"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Orange Soft Drink"],
  nutrition: {
    calories: "140 kcal",
    protein: "0 g",
    carbs: "35 g",
    fat: "0 g"
  }
},

{
  id: 23,
  name: "Sprite",
  description: "Refreshing lemon-lime soft drink.",
  image: "/images/order/sprite.jpg",
  price: 3.50,
  category: "Cold Drinks",
  tags: ["Soft Drink"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Lemon Lime Soft Drink"],
  nutrition: {
    calories: "140 kcal",
    protein: "0 g",
    carbs: "35 g",
    fat: "0 g"
  }
},

{
  id: 24,
  name: "Mützig",
  description: "One of Rwanda's most popular premium beers.",
  image: "/images/order/mutzig.jpg",
  price: 4.99,
  category: "Cold Drinks",
  tags: ["Beer", "Popular"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Barley", "Hops", "Water"],
  nutrition: {
    calories: "210 kcal",
    protein: "2 g",
    carbs: "14 g",
    fat: "0 g"
  }

},

// ================= COCKTAILS =================

{
  id: 26,
  name: "Virgin Mojito",
  description: "Refreshing mint and lime mocktail with sparkling soda.",
  image: "/images/order/virgin-mojito.jpg",
  price: 5.50,
  category: "Cocktails",
  tags: ["Mocktail", "Popular"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Mint", "Lime", "Soda Water", "Sugar"],
  nutrition: {
    calories: "90 kcal",
    protein: "0 g",
    carbs: "22 g",
    fat: "0 g"
  }
},

{
  id: 27,
  name: "Mojito",
  description: "Classic cocktail with fresh mint, lime and white rum.",
  image: "/images/order/mojito.jpg",
  price: 8.50,
  category: "Cocktails",
  tags: ["Cocktail", "Popular"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["White Rum", "Mint", "Lime", "Sugar", "Soda Water"],
  nutrition: {
    calories: "170 kcal",
    protein: "0 g",
    carbs: "18 g",
    fat: "0 g"
  }
},

{
  id: 28,
  name: "Piña Colada",
  description: "Creamy tropical cocktail with pineapple and coconut.",
  image: "/images/order/pina-colada.jpg",
  price: 9.00,
  category: "Cocktails",
  tags: ["Cocktail"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["White Rum", "Pineapple Juice", "Coconut Cream"],
  nutrition: {
    calories: "245 kcal",
    protein: "1 g",
    carbs: "26 g",
    fat: "8 g"
  }
},

{
  id: 29,
  name: "Tequila Sunrise",
  description: "A colorful cocktail made with tequila, orange juice and grenadine.",
  image: "/images/order/tequila-sunrise.jpg",
  price: 8.80,
  category: "Cocktails",
  tags: ["Cocktail"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Tequila", "Orange Juice", "Grenadine"],
  nutrition: {
    calories: "190 kcal",
    protein: "0 g",
    carbs: "20 g",
    fat: "0 g"
  }
},

{
  id: 30,
  name: "Passion Mojito",
  description: "A tropical twist on the classic mojito with fresh passion fruit.",
  image: "/images/order/passionmojito.jpg",
  price: 9.20,
  category: "Cocktails",
  tags: ["Cocktail", "Popular"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["White Rum", "Passion Fruit", "Mint", "Lime", "Sugar"],
  nutrition: {
    calories: "185 kcal",
    protein: "0 g",
    carbs: "21 g",
    fat: "0 g"
  }
},

{
  id: 31,
  name: "Strawberry Daiquiri",
  description: "Frozen strawberry cocktail with fresh lime and rum.",
  image: "/images/order/strawberrydaiquiri.jpg",
  price: 9.50,
  category: "Cocktails",
  tags: ["Cocktail"],
  popular: false,
  vegetarian: true,
  available: true,
  ingredients: ["White Rum", "Strawberries", "Lime Juice", "Sugar"],
  nutrition: {
    calories: "210 kcal",
    protein: "1 g",
    carbs: "25 g",
    fat: "0 g"
  }
},

{
  id: 32,
  name: "Tropical Sunrise",
  description: "Refreshing alcohol-free tropical fruit mocktail.",
  image: "/images/order/tropical-sunrise.jpg",
  price: 6.50,
  category: "Cocktails",
  tags: ["Mocktail"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Orange Juice", "Pineapple Juice", "Grenadine"],
  nutrition: {
    calories: "125 kcal",
    protein: "1 g",
    carbs: "30 g",
    fat: "0 g"
  }
},

// ================= SIDES =================

{
  id: 33,
  name: "French Fries",
  description: "Golden crispy fries served fresh.",
  image: "/images/order/frenchfries.jpg",
  price: 4.50,
  category: "Sides",
  tags: ["Popular"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Potatoes", "Salt", "Vegetable Oil"],
  nutrition: {
    calories: "365 kcal",
    protein: "4 g",
    carbs: "48 g",
    fat: "17 g"
  }
},

{
  id: 34,
  name: "ipirawu",
  description: "Steamed white rice prepared fresh daily.",
  image: "/images/order/ipirau.jpg",
  price: 20.99,
  category: "Sides",
  tags: ["Traditional"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Rice"],
  nutrition: {
    calories: "210 kcal",
    protein: "4 g",
    carbs: "45 g",
    fat: "0 g"
  }
},

{
  id: 35,
  name: "Ibitoke",
  description: "Traditional boiled green plantains.",
  image: "/images/order/ibitoki.jpg",
  price: 8.99,
  category: "Sides",
  tags: ["Traditional"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Green Plantains"],
  nutrition: {
    calories: "180 kcal",
    protein: "2 g",
    carbs: "42 g",
    fat: "0 g"
  }
},

{
  id: 36,
  name: "Imvange",
  description: "Freshly boiled potatoes served warm.",
  image: "/images/order/imvange.jpg",
  price: 4.99,
  category: "Sides",
  tags: ["Traditional"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Potatoes"],
  nutrition: {
    calories: "165 kcal",
    protein: "4 g",
    carbs: "37 g",
    fat: "0 g"
  }
},

{
  id: 37,
  name: "Kachumbari Salad",
  description: "Fresh tomato, onion and cucumber salad.",
  image: "/images/order/kachumbali salad.jpg",
  price: 4.50,
  category: "Sides",
  tags: ["Fresh", "Vegetarian"],
  popular: true,
  vegetarian: true,
  available: true,
  ingredients: ["Tomatoes", "Onions", "Cucumber", "Lemon", "Salt"],
  nutrition: {
    calories: "90 kcal",
    protein: "2 g",
    carbs: "12 g",
    fat: "3 g"
  }
},

{
  id: 38,
  name: "Ibigori Byokeje",
  description: "Sweet grilled corn served with butter.",
  image: "/images/order/ibigori.jpg",
  price: 4.20,
  category: "Sides",
  tags: ["Street Food"],
  popular: false,
  vegetarian: true,
  available: true,
  ingredients: ["Corn", "Butter", "Salt"],
  nutrition: {
    calories: "180 kcal",
    protein: "5 g",
    carbs: "32 g",
    fat: "4 g"
  }
},

];

