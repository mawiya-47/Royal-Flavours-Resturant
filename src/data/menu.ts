import { MenuItem } from '../types';

export const INITIAL_MENU: MenuItem[] = [
  // --- DESI FOOD ---
  {
    id: "desi-biryani-1",
    name: "Royal Mutton Biryani",
    category: "DESI FOOD",
    description: "Fragrant basmati rice layered with tender mutton marinated in yogurt and organic spices, garnished with caramelized onions, saffron, and mint.",
    image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80",
    price: 18.99,
    rating: 4.9,
    availability: true,
    isChefSpecial: true,
    isBestSeller: true
  },
  {
    id: "desi-karahi-1",
    name: "Peshawari Mutton Karahi",
    category: "DESI FOOD",
    description: "Succulent mutton wok-cooked in freshly ground black pepper, tomatoes, ginger, and garlic over high heat inside our traditional steel wok.",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=600&q=80",
    price: 24.50,
    rating: 4.8,
    availability: true,
    isTrending: true
  },
  {
    id: "desi-nihari-1",
    name: "Shahi Beef Nihari",
    category: "DESI FOOD",
    description: "Overnight slow-cooked beef shank stewed in rich, aromatic flour-based gravy, garnished with slivered ginger, fresh coriander, lemon juice, and green chilies.",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80",
    price: 15.99,
    rating: 4.7,
    availability: true,
    isBestSeller: true
  },
  {
    id: "desi-haleem-1",
    name: "Degh-Style Chicken Haleem",
    category: "DESI FOOD",
    description: "Slow-brewed mixture of barley, wheat, lentils, and shredded chicken, spiced with garam masala and topped with pure desi ghee.",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80",
    price: 11.99,
    rating: 4.6,
    availability: true
  },

  // --- BBQ SECTION ---
  {
    id: "bbq-tikka-1",
    name: "Spicy Chicken Tikka",
    category: "BBQ SECTION",
    description: "Bone-in chicken quarter marinated in lime juice, yogurt, red chili powder, and special tandoori masala, char-grilled to juicy perfection.",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80",
    price: 12.99,
    rating: 4.8,
    availability: true,
    isBestSeller: true
  },
  {
    id: "bbq-malai-1",
    name: "Reshmi Malai Boti",
    category: "BBQ SECTION",
    description: "Boneless chicken cubes cream-marinated with mild green chilies, coriander, heavy cream, and butter, grilled on open coals.",
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80",
    price: 14.50,
    rating: 4.9,
    availability: true,
    isChefSpecial: true
  },
  {
    id: "bbq-kebab-1",
    name: "Royal Seekh Kebab",
    category: "BBQ SECTION",
    description: "Prime minced beef mixed with chopped onions, fresh herbs, and spices, threaded onto skewers and wood-fired.",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80",
    price: 13.99,
    rating: 4.7,
    availability: true,
    isTrending: true
  },

  // --- CHINESE SECTION ---
  {
    id: "cn-manchurian-1",
    name: "Saucier Chicken Manchurian",
    category: "CHINESE SECTION",
    description: "Crispy batter-fried chicken bites tossed in a sweet, sour, and mildly spicy red garlic gravy, served with egg fried rice.",
    image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
    price: 14.99,
    rating: 4.5,
    availability: true
  },
  {
    id: "cn-chowmein-1",
    name: "Wok-fired Chicken Chow Mein",
    category: "CHINESE SECTION",
    description: "Hand-pulled stir fry noodles laden with shredded chicken breast, crisp cabbage, carrot juliennes, and spring onion in rich soy oyster sauce.",
    image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80",
    price: 12.50,
    rating: 4.6,
    availability: true,
    isBestSeller: true
  },

  // --- CONTINENTAL SECTION ---
  {
    id: "cont-steak-1",
    name: "Royal Ribeye Steak",
    category: "CONTINENTAL SECTION",
    description: "350g flame-seared premium prime beef ribeye served with roasted garlic mashed potatoes, sautéed asparagus, and rich wild mushroom demiglace.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80",
    price: 29.99,
    rating: 4.9,
    availability: true,
    isChefSpecial: true
  },
  {
    id: "cont-pasta-1",
    name: "Classic Alfredo Fettucine",
    category: "CONTINENTAL SECTION",
    description: "Creamy fettuccine tossed in dynamic homemade butter, garlic, heavy cream sauce with pan-fried chicken and sliced parmigiano reggiano.",
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80",
    price: 16.99,
    rating: 4.7,
    availability: true,
    isTrending: true
  },

  // --- FAST FOOD ---
  {
    id: "ff-burger-1",
    name: "Smoked Wagyu Gold Burger",
    category: "FAST FOOD",
    description: "Wagyu beef patty on a house toasted brioche bun, sharp cheddar, gold truffle aioli, tobacco onion rings, and hand-cut sea salt fries.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    price: 17.99,
    rating: 4.8,
    availability: true,
    isTrending: true
  },
  {
    id: "ff-pizza-1",
    name: "Wood-Fired Truffle Salami Pizza",
    category: "FAST FOOD",
    description: "Handstretched sourdough crust, Neapolitan marinara, fresh buffalo mozzarella, beef salami, drizzled with white truffle honey oil.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    price: 19.50,
    rating: 4.9,
    availability: true,
    isChefSpecial: true
  },

  // --- SEAFOOD ---
  {
    id: "sf-prawn-1",
    name: "Garlic Butter Jumbo Prawns",
    category: "SEAFOOD",
    description: "Gigantic ocean prawns pan-seared with clarifying butter, cracked garlic cloves, white wine reductions, lemon squeeze, and fresh garden chives.",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    price: 26.99,
    rating: 4.8,
    availability: true,
    isBestSeller: true
  },
  {
    id: "sf-fish-1",
    name: "Spiced Atlantic Grilled Salmon",
    category: "SEAFOOD",
    description: "Herb-encrusted Atlantic salmon fillet, flame-grilled and served on a bed of citrus quinoa with avocado tomato salsa.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80",
    price: 24.99,
    rating: 4.7,
    availability: true
  },

  // --- DESSERTS ---
  {
    id: "ds-lava-1",
    name: "Decadent Chocolate Lava Cake",
    category: "DESSERTS",
    description: "Rich dark Belgian chocolate soufflé cake with a warm liquid chocolate center, accompanied with a scoop of French vanilla bean gelato.",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80",
    price: 8.99,
    rating: 4.9,
    availability: true,
    isBestSeller: true
  },
  {
    id: "ds-kunafa-1",
    name: "Warm Cheese Kunafa",
    category: "DESSERTS",
    description: "Traditional Middle-Eastern golden spun shredded physical pastry layered with sweet melted mozzarella cheese, soaked in cardamom orange blossom syrup.",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80",
    price: 10.50,
    rating: 4.9,
    availability: true,
    isChefSpecial: true
  },

  // --- DRINKS ---
  {
    id: "dr-mocktrail-1",
    name: "Royal Golden Glow Elixir",
    category: "DRINKS",
    description: "Premium cold mocktail blending crisp ginger ale, fresh passionfruit pulp, compressed mint sprigs, and edible 24K gold foil flakes.",
    image: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=600&q=80",
    price: 7.99,
    rating: 4.8,
    availability: true,
    isTrending: true
  },
  {
    id: "dr-latte-1",
    name: "Salted Caramel Cold Brew",
    category: "DRINKS",
    description: "18-hour steep Cold Brew infused with salty golden butter caramel, rich condensed milk, shaken over ice and topped with heavy cream cold foam.",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80",
    price: 5.90,
    rating: 4.7,
    availability: true
  }
];
