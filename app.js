// McDonald's Clone Core JS - Shared Database & Application State

// Helper to simulate network latency
const networkDelay = (ms = 400) => new Promise(resolve => setTimeout(resolve, ms));

// Default Menu Database
const DEFAULT_MENU = [
  {
    id: "big-mac",
    name: "Big Mac®",
    category: "burgers",
    price: 5.89,
    calories: 550,
    description: "Two 100% pure beef patties and Big Mac sauce sandwiched between a sesame seed bun. It's topped with pickles, crisp shredded lettuce, finely chopped onions, and a slice of American cheese.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80" // Premium burger shot
  },
  {
    id: "qpc",
    name: "Quarter Pounder® with Cheese",
    category: "burgers",
    price: 6.29,
    calories: 520,
    description: "Each Quarter Pounder with Cheese burger features a 1/4 lb. of 100% fresh beef patty that's hot, deliciously juicy and cooked when you order. It's seasoned with a pinch of salt and pepper, sizzled on our flat iron grill, then topped with slivered onions, tangy pickles and two slices of melted American cheese on a warm, toasted sesame seed bun.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "double-cheeseburger",
    name: "Double Cheeseburger",
    category: "burgers",
    price: 3.29,
    calories: 440,
    description: "The Double Cheeseburger features two 100% pure beef patties seasoned with just a pinch of salt and pepper. It's topped with tangy pickles, chopped onions, ketchup, mustard, and two melty slices of American cheese on a toasted bun.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "mcchicken",
    name: "McChicken®",
    category: "chicken",
    price: 2.49,
    calories: 400,
    description: "It’s a classic for a reason. The McChicken® is a sweet, savory combination of crispy chicken patty topped with shredded lettuce and creamy mayonnaise, served on a perfectly toasted bun.",
    image: "https://images.unsplash.com/photo-1627662236973-4f8259fa2441?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "spicy-mcchicken",
    name: "Spicy McCrispy™",
    category: "chicken",
    price: 4.99,
    calories: 530,
    description: "Our Spicy McCrispy is a crispy, juicy chicken breast fillet made with 100% all white meat chicken, seasoned and breaded to perfection. It is topped with spicy pepper sauce and crinkle cut pickles, all served on a toasted potato roll.",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "mcnuggets-10",
    name: "10 Pc. Chicken McNuggets®",
    category: "chicken",
    price: 5.19,
    calories: 410,
    description: "Our tender, juicy Chicken McNuggets® are made with 100% white meat chicken and no artificial colors, flavors or preservatives. Crispy on the outside, tender on the inside.",
    image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "large-fries",
    name: "World Famous Fries® (Large)",
    category: "fries",
    price: 3.99,
    calories: 480,
    description: "Our World Famous Fries® are made from premium potatoes such as the Russet Burbank and the Shepody. With a crispy gold exterior and a soft, fluffy interior, they are fried to golden perfection.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "small-fries",
    name: "World Famous Fries® (Small)",
    category: "fries",
    price: 2.19,
    calories: 220,
    description: "Our signature gold fries in a convenient small portion.",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "apple-pie",
    name: "Baked Apple Pie",
    category: "desserts",
    price: 1.89,
    calories: 230,
    description: "Our Baked Apple Pie recipe features 100% American-grown apples, with a lattice-style crust that's baked to a golden brown and sprinkled with sugar.",
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "coke-large",
    name: "Coca-Cola® (Large)",
    category: "drinks",
    price: 1.99,
    calories: 290,
    description: "Cold and refreshing Coca-Cola® fountain drink served over ice. The perfect complement to any McDonald's meal.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=500&q=80"
  },
  {
    id: "milkshake-vanilla",
    name: "Vanilla Shake (Medium)",
    category: "desserts",
    price: 3.79,
    calories: 570,
    description: "Our Vanilla Shake is made with creamy vanilla soft serve, topped with whipped light cream. A delicious classic shake.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80"
  }
];

// LocalStorage Database Driver
const DB = {
  get(key, defaultValue = []) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// Database Initializers
if (!localStorage.getItem("mcd_menu")) {
  DB.set("mcd_menu", DEFAULT_MENU);
}
if (!localStorage.getItem("mcd_users")) {
  // Add a default admin user and test user
  DB.set("mcd_users", [
    {
      name: "McDonald's Admin",
      email: "admin@mcd.com",
      password: "admin",
      points: 99999,
      history: [],
      isAdmin: true
    },
    {
      name: "John Doe",
      email: "john@gmail.com",
      password: "password123",
      points: 1500, // 1500 starter points to immediately try redeeming a Big Mac or Fries
      history: []
    }
  ]);
}
if (!localStorage.getItem("mcd_orders")) {
  DB.set("mcd_orders", []);
}

// Simulated API Layer (mimicking async network calls with latency)
const API = {
  // Authentication
  async login(email, password) {
    await networkDelay(600);
    const users = DB.get("mcd_users");
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) {
      throw new Error("Invalid email or password.");
    }
    DB.set("mcd_current_user", user.email);
    // Initialize cart for user if not exists
    if (!localStorage.getItem(`mcd_cart_${user.email}`)) {
      DB.set(`mcd_cart_${user.email}`, []);
    }
    return { name: user.name, email: user.email, points: user.points, isAdmin: !!user.isAdmin };
  },

  async register(name, email, password) {
    await networkDelay(700);
    if (!name || !email || !password) {
      throw new Error("All fields are required.");
    }
    const users = DB.get("mcd_users");
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error("An account with this email already exists.");
    }
    const newUser = {
      name,
      email,
      password,
      points: 1000, // Gift 1000 starter rewards points
      history: []
    };
    users.push(newUser);
    DB.set("mcd_users", users);
    DB.set("mcd_current_user", email);
    DB.set(`mcd_cart_${email}`, []);
    return { name: newUser.name, email: newUser.email, points: newUser.points, isAdmin: false };
  },

  async logout() {
    await networkDelay(200);
    localStorage.removeItem("mcd_current_user");
  },

  async getCurrentUser() {
    const email = localStorage.getItem("mcd_current_user");
    if (!email) return null;
    const users = DB.get("mcd_users");
    const user = users.find(u => u.email === email);
    if (!user) return null;
    return { name: user.name, email: user.email, points: user.points, isAdmin: !!user.isAdmin };
  },

  // Menu items CRUD
  async getMenu() {
    await networkDelay(300);
    return DB.get("mcd_menu");
  },

  async addMenuItem(item) {
    await networkDelay(500);
    const menu = DB.get("mcd_menu");
    const id = item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newItem = { ...item, id };
    menu.push(newItem);
    DB.set("mcd_menu", menu);
    // Notify other tabs
    localStorage.setItem("mcd_menu_updated", Date.now());
    return newItem;
  },

  async deleteMenuItem(id) {
    await networkDelay(400);
    let menu = DB.get("mcd_menu");
    menu = menu.filter(item => item.id !== id);
    DB.set("mcd_menu", menu);
    localStorage.setItem("mcd_menu_updated", Date.now());
  },

  // Orders
  async placeOrder(type, address, paymentDetails) {
    await networkDelay(1000); // Placing an order feels substantial
    const email = localStorage.getItem("mcd_current_user");
    if (!email) throw new Error("Authentication required to place order.");
    
    const cartItems = Cart.get();
    if (cartItems.length === 0) throw new Error("Cart is empty.");
    
    const users = DB.get("mcd_users");
    const userIndex = users.findIndex(u => u.email === email);
    const user = users[userIndex];

    const subtotal = Cart.getSubtotal();
    const discount = Cart.getDiscount();
    const deliveryFee = type === "delivery" ? 3.99 : 0.00;
    const tax = (subtotal - discount) * 0.08;
    const total = (subtotal - discount) + deliveryFee + tax;
    
    // Earn 10 points per dollar on subtotal (excluding discount)
    const pointsEarned = Math.max(0, Math.floor((subtotal - discount) * 10));

    // Create Order Object
    const orders = DB.get("mcd_orders");
    const orderId = "MCD-" + Math.floor(100000 + Math.random() * 900000);
    const newOrder = {
      id: orderId,
      email: email,
      userName: user.name,
      items: [...cartItems],
      subtotal: subtotal.toFixed(2),
      discount: discount.toFixed(2),
      deliveryFee: deliveryFee.toFixed(2),
      tax: tax.toFixed(2),
      total: total.toFixed(2),
      pointsEarned,
      type,
      address,
      status: "pending", // pending -> preparing -> shipping -> delivered
      date: new Date().toISOString()
    };

    orders.push(newOrder);
    DB.set("mcd_orders", orders);

    // Update User's Profile Points and History
    user.points += pointsEarned;
    if (!user.history) user.history = [];
    user.history.push(orderId);
    users[userIndex] = user;
    DB.set("mcd_users", users);

    // Reset Cart
    Cart.clear();

    // Trigger tab updates
    localStorage.setItem("mcd_order_placed", orderId);
    return newOrder;
  },

  async getUserOrders() {
    await networkDelay(400);
    const email = localStorage.getItem("mcd_current_user");
    if (!email) return [];
    const orders = DB.get("mcd_orders");
    return orders.filter(o => o.email === email).sort((a,b) => new Date(b.date) - new Date(a.date));
  },

  async getOrderDetails(orderId) {
    const orders = DB.get("mcd_orders");
    return orders.find(o => o.id === orderId) || null;
  },

  async getAllOrders() {
    await networkDelay(500);
    const orders = DB.get("mcd_orders");
    return orders.sort((a,b) => new Date(b.date) - new Date(a.date));
  },

  async updateOrderStatus(orderId, newStatus) {
    await networkDelay(300);
    const orders = DB.get("mcd_orders");
    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex === -1) throw new Error("Order not found.");
    
    orders[orderIndex].status = newStatus;
    DB.set("mcd_orders", orders);
    
    // Crucial: Set a key in localStorage to trigger storage events in track.html!
    localStorage.setItem("mcd_order_status_update", JSON.stringify({ id: orderId, status: newStatus, time: Date.now() }));
    return orders[orderIndex];
  },

  // Points and Rewards
  async redeemRewardItem(rewardId, pointsCost, itemName, itemImage) {
    await networkDelay(500);
    const email = localStorage.getItem("mcd_current_user");
    if (!email) throw new Error("Please log in to redeem rewards.");

    const users = DB.get("mcd_users");
    const userIndex = users.findIndex(u => u.email === email);
    const user = users[userIndex];

    if (user.points < pointsCost) {
      throw new Error(`Insufficient points. You need ${pointsCost} points to redeem this reward.`);
    }

    // Deduct points
    user.points -= pointsCost;
    users[userIndex] = user;
    DB.set("mcd_users", users);

    // Add reward item to Cart with $0 price
    Cart.add({
      id: `reward-${rewardId}-${Date.now()}`,
      name: `[Reward] ${itemName}`,
      price: 0.00,
      image: itemImage,
      description: `Redeemed for ${pointsCost} Points`,
      isReward: true,
      pointsCost
    });

    // Notify other tabs
    localStorage.setItem("mcd_points_updated", user.points);
    return user.points;
  }
};

// Cart Management System
const Cart = {
  getLocalStorageKey() {
    const email = localStorage.getItem("mcd_current_user") || "anonymous";
    return `mcd_cart_${email}`;
  },

  get() {
    return DB.get(this.getLocalStorageKey(), []);
  },

  set(cart) {
    DB.set(this.getLocalStorageKey(), cart);
    // Dispatch an event to update local DOM components
    window.dispatchEvent(new CustomEvent("mcd-cart-updated"));
    // Sync across tabs
    localStorage.setItem("mcd_cart_synced", Date.now());
  },

  add(item, quantity = 1, customizations = {}) {
    const cart = this.get();
    
    // If it's a reward, add as a separate item. For normal items, merge same items with exact same customizations.
    const customKeys = Object.keys(customizations);
    const existingIndex = item.isReward ? -1 : cart.findIndex(c => 
      c.id === item.id && 
      Object.keys(c.customizations || {}).length === customKeys.length &&
      customKeys.every(k => c.customizations[k] === customizations[k])
    );

    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: parseFloat(item.price),
        image: item.image,
        description: item.description,
        isReward: !!item.isReward,
        quantity,
        customizations
      });
    }
    
    this.set(cart);
  },

  remove(index) {
    const cart = this.get();
    cart.splice(index, 1);
    this.set(cart);
  },

  updateQuantity(index, quantity) {
    const cart = this.get();
    if (quantity <= 0) {
      cart.splice(index, 1);
    } else {
      cart[index].quantity = quantity;
    }
    this.set(cart);
  },

  clear() {
    this.set([]);
    localStorage.removeItem("mcd_active_coupon");
  },

  getSubtotal() {
    return this.get().reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  applyCoupon(code) {
    const cleanCode = code.toUpperCase().trim();
    if (cleanCode === "FREEBIGMAC") {
      // Big Mac coupon gives a free Big Mac if subtotal (excl. Big Mac) is >= 1.00
      const cart = this.get();
      const hasBigMac = cart.some(item => item.id === "big-mac");
      if (!hasBigMac) {
        throw new Error("Coupon requires a Big Mac® in your cart.");
      }
      
      const subtotalWithoutBigMac = cart
        .filter(item => item.id !== "big-mac")
        .reduce((sum, item) => sum + (item.price * item.quantity), 0);

      if (subtotalWithoutBigMac < 1.00) {
        throw new Error("Coupon requires a minimum purchase of $1.00 (excluding the Big Mac).");
      }
      
      localStorage.setItem("mcd_active_coupon", "FREEBIGMAC");
      window.dispatchEvent(new CustomEvent("mcd-cart-updated"));
      return true;
    }
    throw new Error("Invalid promo code.");
  },

  getDiscount() {
    const coupon = localStorage.getItem("mcd_active_coupon");
    if (coupon === "FREEBIGMAC") {
      const cart = this.get();
      const bigMacItem = cart.find(item => item.id === "big-mac");
      if (bigMacItem) {
        // Discount equals price of one Big Mac
        return bigMacItem.price;
      }
    }
    return 0.00;
  }
};

// UI Notification Toasts
function showToast(message, type = "info") {
  // Remove existing toast if present
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = "🔔";
  if (type === "success") icon = "✅";
  if (type === "error") icon = "❌";

  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  document.body.appendChild(toast);
  
  // Trigger transition
  setTimeout(() => toast.classList.add("show"), 50);
  
  // Auto dismiss
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// Global Navbar Updates & User Session Management
function updateNavbar() {
  const email = localStorage.getItem("mcd_current_user");
  const navActionsContainer = document.getElementById("nav-actions");
  const cartBadge = document.getElementById("cart-badge");
  
  // Update Cart Count Badge
  if (cartBadge) {
    const cartCount = Cart.get().reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = cartCount;
    cartBadge.style.display = cartCount > 0 ? "flex" : "none";
  }

  if (!navActionsContainer) return;

  if (email) {
    // Fetch latest user details to show points
    const users = DB.get("mcd_users");
    const user = users.find(u => u.email === email);
    
    if (user) {
      navActionsContainer.innerHTML = `
        <div class="user-menu" id="user-menu-btn">
          <span>👑 ${user.points} pts</span>
          <span>Hi, ${user.name.split(" ")[0]}</span>
          <span style="font-size: 0.75rem;">▼</span>
          
          <div class="user-dropdown" id="user-dropdown-menu">
            <div class="user-dropdown-header">${user.email}</div>
            <a href="rewards.html">🎁 My Rewards</a>
            <a href="menu.html">🍔 Order Now</a>
            ${user.isAdmin ? '<a href="admin.html" style="font-weight: 700; color: var(--mcd-yellow) !important; background-color: rgba(255, 188, 13, 0.1);">🛠️ Admin Panel</a>' : ''}
            <button id="logout-nav-btn" class="user-dropdown-logout">🚪 Sign Out</button>
          </div>
        </div>
      `;

      // Set up click handlers for user dropdown
      const btn = document.getElementById("user-menu-btn");
      const dropdown = document.getElementById("user-dropdown-menu");
      
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("show");
      });

      const logoutBtn = document.getElementById("logout-nav-btn");
      logoutBtn.addEventListener("click", async (e) => {
        e.stopPropagation();
        await API.logout();
        showToast("Signed out successfully!", "info");
        setTimeout(() => {
          window.location.href = "index.html";
        }, 800);
      });
    }
  } else {
    navActionsContainer.innerHTML = `
      <a href="login.html" class="btn-signin">Sign In</a>
    `;
  }
}

// Close user dropdown if clicked outside
document.addEventListener("click", () => {
  const dropdown = document.getElementById("user-dropdown-menu");
  if (dropdown) dropdown.classList.remove("show");
});

// Sync Theme (Light / Dark mode)
function initTheme() {
  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  const updateThemeUI = (isDark) => {
    if (isDark) {
      document.body.classList.add("dark-mode");
      themeBtn.innerHTML = "☀️";
    } else {
      document.body.classList.remove("dark-mode");
      themeBtn.innerHTML = "🌙";
    }
  };

  // Read current theme state
  const isDark = localStorage.getItem("mcd_dark_mode") === "true";
  updateThemeUI(isDark);

  themeBtn.addEventListener("click", () => {
    const isCurrentlyDark = document.body.classList.contains("dark-mode");
    const newDark = !isCurrentlyDark;
    localStorage.setItem("mcd_dark_mode", newDark);
    updateThemeUI(newDark);
    showToast(newDark ? "Dark mode activated!" : "Light mode activated!", "success");
  });
}

// Custom listeners for cross-tab syncing
window.addEventListener("storage", (e) => {
  // If anything auth/cart/order related updates, re-render the navbar
  if (e.key === "mcd_current_user" || e.key.startsWith("mcd_cart_") || e.key === "mcd_cart_synced") {
    updateNavbar();
  }
  // Custom reload commands for active updates
  if (e.key === "mcd_menu_updated" && window.location.pathname.includes("menu.html")) {
    showToast("Menu catalog updated! Reloading...", "info");
    setTimeout(() => window.location.reload(), 1000);
  }
});

// Cart-specific Event Dispatcher sync
window.addEventListener("mcd-cart-updated", () => {
  updateNavbar();
});

// Run Navbar & Theme Setup on DOM Ready
document.addEventListener("DOMContentLoaded", () => {
  updateNavbar();
  initTheme();
});
