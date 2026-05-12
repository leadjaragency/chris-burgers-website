export interface MenuItem {
  name: string;
  description?: string;
  price: string;
  comboPrice?: string;
  popular?: boolean;
  note?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  emoji: string;
  comboNote?: string;
  note?: string;
  items: MenuItem[];
}

export const menuCategories: MenuCategory[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    emoji: "🍳",
    note: "Served all day from 6am to 2pm",
    items: [
      {
        name: "XXL Breakfast",
        description: "2 Eggs, Hash Brown, 2 Bacon, 2 Sausage, 2 Ham, 2 Toast, Drink",
        price: "$22",
        popular: true,
      },
      {
        name: "XL Breakfast",
        description: "2 Eggs, Hash Brown, 3 Bacon, 2 Sausage, 2 Toast, Drink",
        price: "$18",
        popular: true,
      },
      {
        name: "Large Breakfast",
        description: "2 Eggs, 2 Bacon or 2 Sausage or 2 Ham, Hash Brown, 2 Toast, Drink",
        price: "$15",
      },
      {
        name: "Medium Breakfast",
        description: "2 Eggs, 2 Bacon or 2 Sausage or 2 Ham, Hash Brown, Drink",
        price: "$14",
      },
      {
        name: "Small Breakfast",
        description: "2 Eggs, 2 Bacon or 2 Sausage or 2 Ham, 2 Toast, Drink",
        price: "$12",
      },
      {
        name: "Breakfast Bowl",
        description: "Available 6am–11am only",
        price: "$15",
        popular: true,
      },
      {
        name: "Breakfast Wrap",
        description: "Available 6am–11am only",
        price: "$10",
      },
      {
        name: "Croissant, Egg, Cheese & Bacon or Ham",
        price: "$8",
      },
      {
        name: "Chocolate Croissant (Nutella)",
        price: "$4.50",
      },
      {
        name: "Butter Croissant",
        price: "$3",
      },
      {
        name: "Pancakes (2)",
        price: "$6",
      },
      {
        name: "French Toast (2)",
        price: "$6",
      },
      {
        name: "Egg & Bread Sandwich",
        price: "$6",
      },
      {
        name: "Hashbrown",
        price: "R $5 / L $7",
      },
      {
        name: "Breakfast Poutine",
        price: "$16",
        popular: true,
      },
    ],
  },
  {
    id: "poutine",
    label: "Poutine",
    emoji: "🍟",
    items: [
      {
        name: "Classic Poutine",
        price: "R $9 / L $12",
        popular: true,
      },
      {
        name: "Chicken Poutine",
        description: "Fried chicken, onions, carrots & peas, gravy, cheese",
        price: "$16",
        popular: true,
      },
      {
        name: "Curry Chicken Poutine",
        description: "Chicken curry, onions, carrots & peas, cheese",
        price: "$16",
        popular: true,
      },
      {
        name: "Buffalo Popcorn Chicken Poutine",
        price: "$16",
      },
      {
        name: "Bacon Poutine",
        price: "$16",
      },
      {
        name: "Sausage Poutine",
        price: "$16",
      },
      {
        name: "Hamburger Poutine",
        price: "$16",
      },
    ],
  },
  {
    id: "burgers",
    label: "Burgers",
    emoji: "🍔",
    comboNote: "Combo 1: Fries or Mashed potato, gravy, coleslaw & pop  |  Combo 2: Salad or Rice & pop",
    items: [
      {
        name: "Hamburger (4oz)",
        price: "$7",
        comboPrice: "$13",
      },
      {
        name: "Double Hamburger (8oz)",
        price: "$10",
        comboPrice: "$16",
      },
      {
        name: "Triple Hamburger (12oz)",
        price: "$13",
        comboPrice: "$19",
      },
      {
        name: "Cheeseburger (4oz)",
        price: "$9",
        comboPrice: "$15",
        popular: true,
      },
      {
        name: "Double Cheeseburger (8oz)",
        price: "$12",
        comboPrice: "$18",
        popular: true,
      },
      {
        name: "Triple Cheeseburger (12oz)",
        price: "$15",
        comboPrice: "$21",
      },
      {
        name: "Chris Triple Cheeseburger (12oz)",
        description: "3 beef patties, 3 bacon, 3 cheese, no veg — the house special",
        price: "$20",
        comboPrice: "$26",
        popular: true,
      },
      {
        name: "Breaded Chicken Burger (4oz)",
        price: "$10",
        comboPrice: "$16",
      },
      {
        name: "Double Chicken Burger (8oz)",
        price: "$13",
        comboPrice: "$19",
      },
      {
        name: "Croissant Cheeseburger",
        price: "$12",
        comboPrice: "$18",
        popular: true,
      },
      {
        name: "Double Croissant Cheeseburger",
        price: "$15",
        comboPrice: "$21",
      },
      {
        name: "Waffles Cheeseburger",
        price: "$14",
        comboPrice: "$20",
      },
      {
        name: "Veg Burger",
        price: "$8",
        comboPrice: "$12",
      },
    ],
  },
  {
    id: "sandwiches",
    label: "Sandwiches",
    emoji: "🥪",
    comboNote: "Combo 1: Fries or Mashed potato, gravy, coleslaw & pop  |  Combo 2: Salad or Rice & pop",
    items: [
      {
        name: "Cheesy Hamburger & Onions",
        price: "$10",
        comboPrice: "$16",
      },
      {
        name: "Grilled Chicken Sandwich",
        price: "$10",
        comboPrice: "$16",
        popular: true,
      },
      {
        name: "BLT",
        price: "$8",
        comboPrice: "$14",
      },
      {
        name: "Grilled Cheese",
        price: "$6",
        comboPrice: "$12",
      },
      {
        name: "Roast Beef",
        price: "$13",
        comboPrice: "$19",
      },
      {
        name: "Black Forest Ham with Cheese",
        price: "$7",
        comboPrice: "$13",
      },
    ],
  },
  {
    id: "wraps",
    label: "Wraps",
    emoji: "🌯",
    comboNote: "Combo 1: Fries or Mashed potato, gravy, coleslaw & pop  |  Combo 2: Salad or Rice & pop",
    items: [
      {
        name: "Crispy Chicken Wrap",
        price: "$10",
        comboPrice: "$16",
        popular: true,
      },
      {
        name: "Cheesy Hamburger Wrap",
        price: "$10",
        comboPrice: "$16",
      },
    ],
  },
  {
    id: "specials",
    label: "Specials",
    emoji: "⭐",
    items: [
      {
        name: "Fries With Works",
        description: "Fries topped with hamburger, onions, gravy, carrots & peas",
        price: "$14",
        popular: true,
      },
      {
        name: "Hot Hamburger Plate",
        price: "$14",
      },
      {
        name: "Chicken Tenders Combo",
        description: "Fries/Mashed potato, gravy, coleslaw & a pop",
        price: "$11 (2 pcs) / $15 (4 pcs)",
        popular: true,
      },
      {
        name: "Fish and Chips",
        price: "$13 (1 pc) / $19 (2 pcs)",
      },
    ],
  },
  {
    id: "appetizers",
    label: "Appetizers & Sides",
    emoji: "🧅",
    items: [
      {
        name: "Breaded Wings",
        price: "$8 (½ lb) / $15 (1 lb) / $26 (2 lbs)",
        popular: true,
      },
      {
        name: "Onion Rings",
        price: "$8",
      },
      {
        name: "Veg Samosa",
        price: "$5 (3 pcs) / $9 (6 pcs)",
      },
      {
        name: "Sweet Potato Fries & Homemade Sauce",
        price: "$9",
      },
      {
        name: "Gang Platter",
        description: "Chicken wings, veg samosa, onion rings, sweet potato fries, fries, chicken tender",
        price: "$25",
        popular: true,
      },
      {
        name: "Mashed Potato",
        price: "R $4 / L $6",
      },
      {
        name: "Fries",
        price: "R $5 / L $7",
      },
      {
        name: "Coleslaw",
        price: "R $3 / L $5",
      },
      {
        name: "Gravy",
        price: "R $3 / L $5",
      },
      {
        name: "Rice",
        price: "R $4 / L $6",
      },
      {
        name: "Home Made Soup",
        price: "$7",
      },
    ],
  },
  {
    id: "kids",
    label: "Kids Menu",
    emoji: "🧒",
    items: [
      {
        name: "Chicken Tender Combo",
        description: "2 chicken tenders, fries/mashed, cookie, juice",
        price: "$8",
      },
      {
        name: "Kids Cheeseburger (2oz)",
        description: "Fries/mashed, cookie, juice",
        price: "$8",
      },
      {
        name: "Kids Chicken Burger",
        description: "Fries/mashed, cookie, juice",
        price: "$8",
      },
      {
        name: "Small Poutine, Cookie & Juice",
        price: "$8",
      },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    emoji: "☕",
    items: [
      {
        name: "Coffee / Tea / Juice / Pop / Choco Milk",
        note: "No refills on coffee, tea, or chai",
        price: "$2.50",
      },
      {
        name: "Chai",
        note: "No refills",
        price: "$3.50",
      },
      {
        name: "Energy Drink",
        price: "$3.50 (1) / $6.00 (2)",
      },
      {
        name: "Water",
        price: "$1.50",
      },
      {
        name: "Kulfi Ice Cream",
        price: "$2.99",
      },
      {
        name: "Cookie",
        price: "$1 each / $5 (5 pcs)",
      },
    ],
  },
];
