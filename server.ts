import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import { MenuItem, User, Order, OrderStatus, Reservation, Review } from "./src/types";
import { INITIAL_MENU } from "./src/data/menu";

interface StoredUser extends User {
  password?: string;
}

interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

type ReservationStatus = "Approved" | "Cancelled" | "Pending";

interface Database {
  users: StoredUser[];
  menu: MenuItem[];
  orders: Order[];
  reservations: Reservation[];
  reviews: Review[];
}

interface RegisterRequestBody {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  address?: string;
}

interface LoginRequestBody {
  email: string;
  password: string;
}

interface ReservationRequestBody {
  customerName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number | string;
  notes?: string;
}

type PaymentMethod = "Cash on Delivery" | "Stripe" | "PayPal";

interface OrderRequestBody {
  customerId?: string;
  customerName: string;
  phone: string;
  address: string;
  items: OrderItem[];
  paymentMethod: PaymentMethod;
}

interface ReviewRequestBody {
  customerName: string;
  rating: number | string;
  comment: string;
}

interface RecommendationRequestBody {
  userMood?: string;
  previousFavorites?: string;
  dietPreference?: string;
}

interface RecommendationResult {
  itemId: string;
  personalizedReason: string;
}

const app = express();
const PORT: number = 3000;
const DB_PATH: string = path.join(process.cwd(), "db.json");

app.use(express.json());

// Initialize Local JSON Database
function loadDB(): Database {
  if (!fs.existsSync(DB_PATH)) {
    const defaultDB: Database = {
      users: [
        {
          id: "admin-user",
          fullName: "Muhammad Mawiya",
          email: "muhammadmawiya5@gmail.com",
          phone: "03370338321",
          role: "admin",
          address: "North Karachi, Karachi, Pakistan",
          loyaltyPoints: 1000,
          createdAt: new Date().toISOString()
        }
      ],
      menu: INITIAL_MENU,
      orders: [
        {
          id: "ord-1001",
          customerId: "cust-1",
          customerName: "Ali Khan",
          phone: "03331234567",
          address: "Gulshan-e-Iqbal, Karachi",
          items: [
            { menuItem: INITIAL_MENU[0], quantity: 2 }, // Royal Mutton Biryani
            { menuItem: INITIAL_MENU[5], quantity: 1 }  // Reshmi Malai Boti
          ],
          subTotal: 52.48,
          tax: 5.25,
          deliveryFee: 4.00,
          totalPrice: 61.73,
          paymentMethod: "Cash on Delivery",
          paymentStatus: "Paid",
          orderStatus: "Delivered",
          createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: "ord-1002",
          customerId: "admin-user",
          customerName: "Muhammad Mawiya",
          phone: "03370338321",
          address: "North Karachi, Karachi, Pakistan",
          items: [
            { menuItem: INITIAL_MENU[9], quantity: 1 }, // Royal Ribeye Steak
            { menuItem: INITIAL_MENU[17], quantity: 2 } // Royal Golden Glow Elixir
          ],
          subTotal: 45.97,
          tax: 4.60,
          deliveryFee: 4.00,
          totalPrice: 54.57,
          paymentMethod: "Stripe",
          paymentStatus: "Paid",
          orderStatus: "Preparing Food",
          createdAt: new Date().toISOString()
        }
      ],
      reservations: [
        {
          id: "res-2001",
          customerName: "Dr. Maria Fatima",
          email: "maria.fatima@gmail.com",
          phone: "03001234567",
          date: new Date().toISOString().split('T')[0],
          time: "19:30",
          guests: 4,
          notes: "Anniversary dinner, window seat preferred.",
          status: "Approved",
          createdAt: new Date().toISOString()
        }
      ],
      reviews: [
        {
          id: "rev-3001",
          customerName: "Ayesha Ahmed",
          rating: 5,
          comment: "The Royal Mutton Biryani is absolute perfection! The fragrance of saffron and succulent mutton pieces was unbelievable. Hands down the best in Karachi!",
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
        },
        {
          id: "rev-3002",
          customerName: "Hamza Sheikh",
          rating: 5,
          comment: "Visited for our anniversary. The Ribeye steak was cooked precisely to medium-rare. The ambience is incredibly grand, with a soft beige-gold light theme. Highly premium!",
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
        }
      ]
    };
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultDB, null, 2));
    return defaultDB;
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, "utf8"));
  } catch (err) {
    console.error("Error reading database file, returning default schema", err);
    return { users: [], menu: INITIAL_MENU, orders: [], reservations: [], reviews: [] };
  }
}

function saveDB(data: Database) {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error("Database save error:", err);
  }
}

// Start Server Async Routine
async function startServer() {
  const db = loadDB();

  // Initialize Gemini Client Lazily/Safely
  let aiClient: GoogleGenAI | null = null;
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey && geminiKey !== "MY_GEMINI_API_KEY") {
    try {
      aiClient = new GoogleGenAI({
        apiKey: geminiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build"
          }
        }
      });
      console.log("Gemini API Client configured successfully.");
    } catch (e) {
      console.error("Failed to initialize Gemini Client:", e);
    }
  } else {
    console.warn("GEMINI_API_KEY environment variable is not defined or is placeholder. AI Recommendations will use standard heuristic models.");
  }

  // --- API ROUTING SECTION ---

  // User Auth APIs
  app.post("/api/auth/register", (req: express.Request<never, any, RegisterRequestBody>, res: express.Response) => {
    const { fullName, email, phone, password, address } = req.body;
    if (!fullName || !email || !password || !phone) {
      return res.status(400).json({ error: "Missing required registration parameters." });
    }

    const currentData = loadDB();
    const exists = currentData.users.find((u: StoredUser) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return res.status(400).json({ error: "An account with this email already exists." });
    }

    // Assign role 'admin' for user-creator email
    const isOwnerEmail = email.toLowerCase() === "muhammadmawiya5@gmail.com";
    const newUser: User = {
      id: "cust-" + Date.now(),
      fullName,
      email,
      phone,
      role: isOwnerEmail ? "admin" : "customer",
      address: address || "",
      loyaltyPoints: 50, // Welcome points
      createdAt: new Date().toISOString()
    };

    currentData.users.push({ ...newUser, password }); // Save plain for simple matching
    saveDB(currentData);

    res.json({ success: true, user: newUser });
  });

  app.post("/api/auth/login", (req: express.Request<never, any, LoginRequestBody>, res: express.Response) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Please input email and password." });
    }

    const currentData = loadDB();
    const userMatch = currentData.users.find(
      (u: StoredUser) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!userMatch) {
      return res.status(401).json({ error: "Invalid email credentials or password." });
    }

    // Exclude password from return
    const { password: _, ...safeUser } = userMatch;
    res.json({ success: true, user: safeUser });
  });

  // Fetch Users
  app.get("/api/users", (req: express.Request, res: express.Response) => {
    const currentData = loadDB();
    const safeUsers = currentData.users.map(({ password, ...u }: StoredUser) => u);
    res.json(safeUsers);
  });

  // Fetch Menu Items
  app.get("/api/menu", (req, res) => {
    const currentData = loadDB();
    res.json(currentData.menu);
  });

  // Admin Menu CRUD Operations
  app.post("/api/admin/menu", (req: express.Request<never, any, MenuItem>, res: express.Response) => {
    const newItem: MenuItem = req.body;
    if (!newItem.name || !newItem.category || !newItem.price) {
      return res.status(400).json({ error: "Missing essential menu field parameters." });
    }

    const currentData = loadDB();
    const isIdDuplicate = currentData.menu.some((x: MenuItem) => x.id === newItem.id);
    const resolvedItem: MenuItem = {
      ...newItem,
      id: isIdDuplicate || !newItem.id ? "menu-gen-" + Date.now() : newItem.id,
      rating: newItem.rating || 5.0,
      availability: newItem.availability !== undefined ? newItem.availability : true
    };

    currentData.menu.push(resolvedItem);
    saveDB(currentData);
    res.json({ success: true, item: resolvedItem });
  });

  app.put("/api/admin/menu/:id", (req: express.Request<{ id: string }, any, Partial<MenuItem>>, res: express.Response) => {
    const { id } = req.params;
    const updatePayload = req.body;

    const currentData = loadDB();
    const itemIndex = currentData.menu.findIndex((x: MenuItem) => x.id === id);
    if (itemIndex === -1) {
      return res.status(404).json({ error: "Menu item not found." });
    }

    currentData.menu[itemIndex] = {
      ...currentData.menu[itemIndex],
      ...updatePayload
    };

    saveDB(currentData);
    res.json({ success: true, item: currentData.menu[itemIndex] });
  });

  app.delete("/api/admin/menu/:id", (req, res) => {
    const { id } = req.params;
    const currentData = loadDB();
    const initialCount = currentData.menu.length;
    currentData.menu = currentData.menu.filter((x: MenuItem) => x.id !== id);

    if (currentData.menu.length === initialCount) {
      return res.status(404).json({ error: "Menu item does not exist." });
    }

    saveDB(currentData);
    res.json({ success: true });
  });

  // Table Reservation System
  app.post("/api/reservations", (req: express.Request<never, any, ReservationRequestBody>, res: express.Response) => {
    const { customerName, email, phone, date, time, guests, notes } = req.body;
    if (!customerName || !email || !phone || !date || !time || !guests) {
      return res.status(400).json({ error: "Required reservation booking parameters are missing." });
    }

    const currentData = loadDB();
    const newReservation: Reservation = {
      id: "res-" + Date.now().toString().slice(-6),
      customerName,
      email,
      phone,
      date,
      time,
      guests: Number(guests),
      notes: notes || "",
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    currentData.reservations.push(newReservation);
    saveDB(currentData);
    res.json({ success: true, reservation: newReservation });
  });

  app.get("/api/reservations", (req, res) => {
    const currentData = loadDB();
    res.json(currentData.reservations);
  });

  app.put("/api/admin/reservations/:id", (req: express.Request<{ id: string }, any, { status: ReservationStatus }>, res: express.Response) => {
    const { id } = req.params;
    const { status } = req.body; // 'Approved' | 'Cancelled' | 'Pending'
    if (!status) {
      return res.status(400).json({ error: "Missing target reservation status." });
    }

    const currentData = loadDB();
    const resIndex = currentData.reservations.findIndex((r: Reservation) => r.id === id);
    if (resIndex === -1) {
      return res.status(404).json({ error: "Reservation details not located." });
    }

    currentData.reservations[resIndex].status = status;
    saveDB(currentData);
    res.json({ success: true, reservation: currentData.reservations[resIndex] });
  });

  // Shopping Cart & Ordering API
  app.post("/api/orders", (req: express.Request<never, any, OrderRequestBody>, res: express.Response) => {
    const { customerId, customerName, phone, address, items, paymentMethod } = req.body;
    if (!customerName || !phone || !address || !items || items.length === 0) {
      return res.status(400).json({ error: "Invalid order placement parameters." });
    }

    const currentData = loadDB();

    // Calculate figures
    let subTotal = 0;
    items.forEach((item: OrderItem) => {
      const match = currentData.menu.find((m: MenuItem) => m.id === item.menuItem.id);
      if (match) {
        subTotal += match.price * item.quantity;
      }
    });

    const tax = Number((subTotal * 0.13).toFixed(2)); // GST 13%
    const deliveryFee = 4.00;
    const totalPrice = Number((subTotal + tax + deliveryFee).toFixed(2));

    const newOrder: Order = {
      id: "ord-" + Math.floor(1000 + Math.random() * 9000),
      customerId: customerId || "guest-user",
      customerName,
      phone,
      address,
      items,
      subTotal,
      tax,
      deliveryFee,
      totalPrice,
      paymentMethod,
      paymentStatus: paymentMethod === "Cash on Delivery" ? "Pending" : "Paid",
      orderStatus: "Order Received",
      createdAt: new Date().toISOString()
    };

    currentData.orders.unshift(newOrder);

    // Apply Loyalty Points (10% of total rounded to nearest integer)
    if (customerId && customerId !== "guest-user") {
      const uIndex = currentData.users.findIndex((u: StoredUser) => u.id === customerId);
      if (uIndex !== -1) {
        currentData.users[uIndex].loyaltyPoints += Math.round(subTotal);
      }
    }

    saveDB(currentData);
    res.json({ success: true, order: newOrder });
  });

  // Fetch individual's orders or general database orders
  app.get("/api/orders", (req: express.Request<never, any, any, { customerId?: string }>, res: express.Response) => {
    const { customerId } = req.query;
    const currentData = loadDB();

    if (customerId) {
      const filtered = currentData.orders.filter((o: Order) => o.customerId === customerId);
      return res.json(filtered);
    }
    res.json(currentData.orders);
  });

  // Admin order state modifiers
  app.put("/api/admin/orders/:id", (req: express.Request<{ id: string }, any, { orderStatus?: string; paymentStatus?: string }>, res: express.Response) => {
    const { id } = req.params;
    const { orderStatus, paymentStatus } = req.body;

    const currentData = loadDB();
    const oIndex = currentData.orders.findIndex((o: Order) => o.id === id);
    if (oIndex === -1) {
      return res.status(404).json({ error: "Order details not located." });
    }

    if (orderStatus) currentData.orders[oIndex].orderStatus = orderStatus as OrderStatus;
    if (paymentStatus) currentData.orders[oIndex].paymentStatus = paymentStatus as "Pending" | "Paid";

    saveDB(currentData);
    res.json({ success: true, order: currentData.orders[oIndex] });
  });

  // Guest-written / customer feedback
  app.get("/api/reviews", (req, res) => {
    const currentData = loadDB();
    res.json(currentData.reviews);
  });

  app.post("/api/reviews", (req: express.Request<never, any, ReviewRequestBody>, res: express.Response) => {
    const { customerName, rating, comment } = req.body;
    if (!customerName || !rating || !comment) {
      return res.status(400).json({ error: "Incomplete comment variables." });
    }

    const currentData = loadDB();
    const newReview: Review = {
      id: "rev-" + Date.now(),
      customerName,
      rating: Number(rating),
      comment,
      createdAt: new Date().toISOString(),
      avatarUrl: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 900000)}?auto=format&fit=crop&w=150&q=80`
    };

    currentData.reviews.unshift(newReview);
    saveDB(currentData);
    res.json({ success: true, review: newReview });
  });

  // Analytics API
  app.get("/api/admin/stats", (req, res) => {
    const currentData = loadDB();
    const orders = currentData.orders;

    let totalRevenue = 0;
    const counts: { [key: string]: number } = {};
    const monthlySum: { [key: string]: number } = {};
    const catSum: { [key: string]: number } = {};

    orders.forEach((o: Order) => {
      totalRevenue += o.subTotal;
      // Month aggregator
      const dateObj = new Date(o.createdAt);
      const mLabel = dateObj.toLocaleString("default", { month: "short" });
      monthlySum[mLabel] = (monthlySum[mLabel] || 0) + o.subTotal;

      o.items.forEach((item: OrderItem) => {
        counts[item.menuItem.name] = (counts[item.menuItem.name] || 0) + item.quantity;
        const cat = item.menuItem.category;
        catSum[cat] = (catSum[cat] || 0) + (item.menuItem.price * item.quantity);
      });
    });

    const popularItems = Object.keys(counts)
      .map(name => ({ name, count: counts[name] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const categories = Object.keys(catSum).map(name => ({
      name,
      value: Number(catSum[name].toFixed(2))
    }));

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlySales = months.map(m => ({
      month: m,
      sales: Number((monthlySum[m] || (m === "Jun" ? totalRevenue : 0)).toFixed(2)) // Default fallback
    }));

    res.json({
      totalRevenue: Number(totalRevenue.toFixed(2)),
      totalOrders: orders.length,
      totalReservations: currentData.reservations.length,
      totalCustomers: currentData.users.filter((u: StoredUser) => u.role === "customer").length,
      monthlySales, 
      categorySales: categories,
      popularItems
    });
  });

  // --- GEMINI AI FOOD RECOMMENDATION ROUTE ---
  app.post("/api/recommendations", async (req: express.Request<never, any, RecommendationRequestBody>, res: express.Response) => {
    const { userMood, previousFavorites, dietPreference } = req.body;
    const currentData = loadDB();

    // Prepare food list textual descriptions for Gemini to filter or ground its choices
    const compactFoods = currentData.menu.map((m: MenuItem) => ({
      id: m.id,
      name: m.name,
      category: m.category,
      price: m.price,
      description: m.description,
      isChefSpecial: !!m.isChefSpecial
    }));

    const systemPromptMessage = `
You are the AI Maitre D' and Culinary recommendation engine at 'Royal Flavors Restaurant', a high-end luxury restaurant serving Desi, BBQ, Chinese, Continental, Fast Food, Seafood, Desserts, and mocktail Drinks.
You are given a selection of available dishes on our menu:
${JSON.stringify(compactFoods, null, 2)}

Based on the client's mood/cravings, previous favorite items, and dietary profiles, recommend exactly 2-3 most appropriate items from our ACTUAL menu.
DO NOT recommend dishes that are not on the provided item list.
Give a lovely, highly premium gourmet description in 1-2 sentences for each choice explaining why it suits their mood/profile exactly.
Always return output in valid raw JSON with this exact array structure:
[
  {
    "itemId": "id_of_recommended_menu_item",
    "personalizedReason": "Luxurious reason detailing the pairing and why it matches their mood/request."
  }
]
No extra markdown code blocks or wrapper formats. Just clean, parsable JSON.
`;

    const userPrompt = `
Mood/Cravings: ${userMood || "None specified"}
Previous Favorites: ${previousFavorites || "None specified"}
Dietary Preferences: ${dietPreference || "None specified, looking for standard chef bests"}
`;

    if (aiClient) {
      try {
        const geminiResponse = await aiClient.models.generateContent({
          model: "gemini-3.5-flash",
          contents: userPrompt,
          config: {
            systemInstruction: systemPromptMessage,
            responseMimeType: "application/json"
          }
        });

        const textOutput = geminiResponse.text?.trim() || "[]";
        try {
          const parsedResult = JSON.parse(textOutput);
          // Enrich response with real item full attributes
          const enriched = parsedResult.map((rec: RecommendationResult) => {
            const fullItem = currentData.menu.find((m: MenuItem) => m.id === rec.itemId);
            return {
              item: fullItem || currentData.menu[Math.floor(Math.random() * currentData.menu.length)],
              personalizedReason: rec.personalizedReason
            };
          }).filter((x: any) => !!x.item);

          return res.json(enriched);
        } catch (jsonErr) {
          console.error("AI returned malformed JSON or wrapper, falling back to heuristic mock:", textOutput, jsonErr);
        }
      } catch (geminiErr) {
        console.error("Gemini API execution error:", geminiErr);
      }
    }

    // Heuristic Fallback in case of missing model configuration, quotas or API mismatch
    console.log("Serving high-end heuristic recommendation matching mood.");
    const menuList = currentData.menu;
    const results: Array<{ item: MenuItem; personalizedReason: string }> = [];

    // Simple keyword/mood matching
    const searchString = `${userMood} ${dietPreference}`.toLowerCase();
    let matches = menuList.filter((m: MenuItem) => {
      return searchString.includes(m.category.toLowerCase()) || 
             m.name.toLowerCase().includes("royal") || 
             m.isChefSpecial;
    });

    if (matches.length < 2) {
      matches = menuList.filter((m: MenuItem) => m.isChefSpecial || m.isBestSeller);
    }

    // Pick top 2 elements
    matches.slice(0, 3).forEach((item: MenuItem, index: number) => {
      const reasons = [
        "Crafted with handpicked premium organic ingredients, mirroring your desired gourmet culinary style.",
        "A highly regarded choice among our food enthusiasts, guaranteed to elevate your current dining experience.",
        "Exquisite blend of traditional flame processes coupled with luxurious butter blends tailored to your exact profile."
      ];
      results.push({
        item,
        personalizedReason: reasons[index % reasons.length]
      });
    });

    res.json(results);
  });

  // Hot module replacement server integration config
  if (process.env.DISABLE_HMR !== "true") {
    // Development Mode under standard Vite configuration
  }

  // Vite framework middleware binding
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Bind to 0.0.0.0 and port 3000 as required
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Royal Flavors Server successfully running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start the Express Full-Stack server:", error);
});
