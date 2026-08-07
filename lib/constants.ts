// lib/constants.ts — project-wide constants
// Brand colors, copy, routes, etc. pulled from PROJECT.md

export const BRAND = {
  name: "MILKEY",
  tagline: "Farm To Family",
  mascot: "MILKU",
} as const;

export const COPY = {
  hero: {
    headline: "Freshness Crafted with Love",
    subheading: "From Farm To Family",
    cta: {
      primary: "Explore Products",
      secondary: "Visit Store",
    },
  },
  milkuBubbles: [
    "Welcome to Milkey.",
    "Freshness begins here.",
    "Ready for something sweet?",
  ],
  notFound: "Oops... This page wandered off to the farm.",
} as const;

export const ROUTES = {
  home: "/",
  products: "/products",
  about: "/about",
  contact: "/contact",
} as const;

export const PRODUCTS = [
  {
    slug: "rasmalai",
    name: "Rasmalai",
    type: "Sweet",
    desc: "Soft cottage cheese dumplings in sweetened milk",
    image: "/assets/products/rasmalai.png",
    ingredients: "Milk, Sugar, Cardamom, Saffron, Pistachios",
    nutrition: "Calories: 250kcal, Protein: 6g, Fat: 10g, Carbs: 35g",
  },
  {
    slug: "kalakand",
    name: "Kalakand",
    type: "Sweet",
    desc: "Classic milk cake with a grainy, melt-in-mouth texture",
    image: "/assets/products/kalakand.png",
    ingredients: "Milk, Sugar, Alum, Cardamom",
    nutrition: "Calories: 280kcal, Protein: 8g, Fat: 14g, Carbs: 30g",
  },
  {
    slug: "milk-cake",
    name: "Milk Cake",
    type: "Sweet",
    desc: "Rich and dense caramelized milk fudge",
    image: null,
    ingredients: "Milk, Sugar, Ghee, Lemon Juice",
    nutrition: "Calories: 300kcal, Protein: 7g, Fat: 16g, Carbs: 34g",
  },
  {
    slug: "malai-peda",
    name: "Malai Peda",
    type: "Sweet",
    desc: "Traditional milk fudge flavored with cardamom",
    image: "/assets/products/peda.png",
    ingredients: "Milk, Sugar, Cardamom, Pistachios",
    nutrition: "Calories: 220kcal, Protein: 5g, Fat: 11g, Carbs: 26g",
  },
  {
    slug: "gulab-jamun",
    name: "Gulab Jamun",
    type: "Sweet",
    desc: "Deep-fried milk dumplings soaked in sugar syrup",
    image: "/assets/products/gulab-jamun.png",
    ingredients: "Milk Solids (Khoya), Flour, Sugar, Ghee, Cardamom, Rose Water",
    nutrition: "Calories: 320kcal, Protein: 4g, Fat: 12g, Carbs: 48g",
  },
  {
    slug: "basundi",
    name: "Basundi",
    type: "Sweet",
    desc: "Thickened, sweetened milk flavored with nutmeg and saffron",
    image: "/assets/products/basundi.png",
    ingredients: "Milk, Sugar, Nutmeg, Saffron, Almonds",
    nutrition: "Calories: 240kcal, Protein: 7g, Fat: 10g, Carbs: 32g",
  },
  {
    slug: "shrikhand",
    name: "Shrikhand",
    type: "Sweet",
    desc: "Strained yogurt dessert with cardamom and saffron",
    image: "/assets/products/shrikhand.png",
    ingredients: "Strained Yogurt (Chakka), Sugar, Cardamom, Saffron",
    nutrition: "Calories: 210kcal, Protein: 6g, Fat: 8g, Carbs: 30g",
  },
  {
    slug: "paneer",
    name: "Paneer",
    type: "Dairy",
    desc: "Fresh and soft cottage cheese — farm-churned, pure protein",
    image: "/assets/products/paneer.png",
    ingredients: "Milk, Lemon Juice/Vinegar",
    nutrition: "Calories: 296kcal, Protein: 18g, Fat: 22g, Carbs: 4g",
  },
  {
    slug: "ghee",
    name: "Ghee",
    type: "Dairy",
    desc: "Pure, aromatic clarified butter slow-churned from farm milk",
    image: "/assets/products/ghee.png",
    ingredients: "Milk Fat",
    nutrition: "Calories: 900kcal, Protein: 0g, Fat: 100g, Carbs: 0g",
  },
  {
    slug: "elaichi-lassi",
    name: "Elaichi Lassi",
    type: "Beverage",
    desc: "Creamy chilled yogurt drink infused with fragrant cardamom",
    image: "/assets/products/elaichi-lassi.png",
    ingredients: "Yogurt, Milk, Sugar, Cardamom, Rose Water",
    nutrition: "Calories: 160kcal, Protein: 7g, Fat: 6g, Carbs: 20g",
  },
  {
    slug: "mango-lassi",
    name: "Mango Lassi",
    type: "Beverage",
    desc: "Sun-ripened Alphonso mango blended with thick farm yogurt",
    image: "/assets/products/mango-lassi.png",
    ingredients: "Yogurt, Alphonso Mango Pulp, Milk, Sugar, Cardamom",
    nutrition: "Calories: 180kcal, Protein: 6g, Fat: 5g, Carbs: 28g",
  },
];
