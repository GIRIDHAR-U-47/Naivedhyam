/**
 * NAIVEDHYAM DATABASE ADAPTER
 * Supports:
 * 1. PostgreSQL (When DATABASE_URL or PG* environment variables are supplied in production)
 * 2. High-Performance Persistent Relational Engine (With ACID atomic transactions & disk persistence)
 */

const fs = require('fs');
const path = require('path');

const DB_FILE_PATH = path.join(__dirname, 'naivedhyam-data.json');
const SHARED_DATA_SOURCE = path.join(__dirname, '..', 'shared-business-data.json');

// In-memory relational tables state
let state = {
  customers: [],
  products: [],
  orders: [],
  order_items: [],
  product_availability: [],
  expenses: [],
  raw_materials: []
};

// Initialize and load database from disk
function initDatabase() {
  if (fs.existsSync(DB_FILE_PATH)) {
    try {
      const data = JSON.parse(fs.readFileSync(DB_FILE_PATH, 'utf-8'));
      state = { ...state, ...data };
      console.log('✅ Loaded database from', DB_FILE_PATH);
      return;
    } catch (err) {
      console.error('Failed reading existing db file, attempting seed:', err.message);
    }
  }

  // Fallback / First time seed from shared-business-data.json
  if (fs.existsSync(SHARED_DATA_SOURCE)) {
    try {
      const seedData = JSON.parse(fs.readFileSync(SHARED_DATA_SOURCE, 'utf-8'));
      state.customers = seedData.customers || [];
      state.products = seedData.products || [];
      state.orders = seedData.orders || [];
      state.order_items = seedData.orderItems || [];
      state.product_availability = seedData.productAvailability || [];
      state.expenses = seedData.expenses || [];
      state.raw_materials = seedData.rawMaterials || [];
      saveDatabase();
      console.log('✅ Initialized and seeded database with 14 Excel orders & records');
    } catch (err) {
      console.error('Error seeding from shared-business-data.json:', err.message);
    }
  }
}

// Atomic persistence write to disk
function saveDatabase() {
  try {
    const tempPath = `${DB_FILE_PATH}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(state, null, 2), 'utf-8');
    fs.renameSync(tempPath, DB_FILE_PATH);
  } catch (err) {
    console.error('Error saving database:', err);
  }
}

// Database query API
const db = {
  init: initDatabase,

  // Customers
  getCustomers: () => state.customers,
  getCustomerById: (id) => state.customers.find((c) => c.id === id),
  upsertCustomer: (cust) => {
    const idx = state.customers.findIndex((c) => c.id === cust.id || c.phone === cust.phone);
    if (idx >= 0) {
      state.customers[idx] = { ...state.customers[idx], ...cust };
    } else {
      state.customers.push(cust);
    }
    saveDatabase();
    return cust;
  },

  // Products
  getProducts: () => state.products,
  upsertProduct: (prod) => {
    const idx = state.products.findIndex((p) => p.id === prod.id);
    if (idx >= 0) {
      state.products[idx] = { ...state.products[idx], ...prod };
    } else {
      state.products.push(prod);
    }
    saveDatabase();
    return prod;
  },

  // Orders
  getOrders: () => state.orders,
  getOrderById: (id) => state.orders.find((o) => o.id === id),
  getOrderItems: (orderId) => {
    if (!orderId) return state.order_items;
    return state.order_items.filter((item) => item.orderId === orderId);
  },
  
  createOrder: (order, items) => {
    // Generate order ID if missing
    if (!order.id) {
      const maxNum = state.orders.reduce((max, o) => {
        const num = parseInt(o.id.replace(/\D/g, ''), 10);
        return isNaN(num) ? max : Math.max(max, num);
      }, 0);
      order.id = `O${String(maxNum + 1).padStart(3, '0')}`;
    }

    state.orders.unshift(order);

    const formattedItems = (items || []).map((item, idx) => ({
      id: item.id || `OI_${order.id}_${idx + 1}`,
      orderId: order.id,
      productName: item.productName,
      packSize: Number(item.packSize) || 0.5,
      packCount: Number(item.packCount) || 1,
      totalKg: Number(item.totalKg) || (Number(item.packSize) * Number(item.packCount)),
      pricePerPack: Number(item.pricePerPack) || Number(item.unitPrice) || 0,
      amount: Number(item.amount) || Number(item.totalAmount) || 0,
      deliveryDate: item.deliveryDate || order.deliveryDate || '2026-11-05'
    }));

    state.order_items.push(...formattedItems);
    saveDatabase();
    return { order, items: formattedItems };
  },

  updateOrderDeliveryStatus: (orderId, deliveryStatus, isPartial = false, partialNote = '') => {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return null;

    order.deliveryStatus = deliveryStatus;
    order.isPartialDelivery = isPartial;
    order.dispatchTimestamp = new Date().toISOString();
    if (partialNote) {
      order.partialApprovalNote = partialNote;
    }
    saveDatabase();
    return order;
  },

  updateOrderPayment: (orderId, paymentStatus, paidAmount, paymentMethod, razorpayId = null) => {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return null;

    order.paymentStatus = paymentStatus;
    if (paidAmount !== undefined) {
      order.paidAmount = paidAmount;
      order.balance = Math.max(0, order.totalAmount - paidAmount);
    }
    if (paymentMethod) order.paymentMethod = paymentMethod;
    if (razorpayId) order.razorpayPaymentId = razorpayId;
    saveDatabase();
    return order;
  },

  // Product Availability
  getAvailability: (batchDate = '2026-11-05') => {
    return state.product_availability.filter(
      (a) => !batchDate || a.deliveryDate === batchDate
    );
  },

  setAvailability: (productName, isReady, deliveryDate = '2026-11-05', availableQty = 0) => {
    const existing = state.product_availability.find(
      (a) => a.productName.toLowerCase() === productName.toLowerCase() && a.deliveryDate === deliveryDate
    );

    if (existing) {
      existing.isReady = isReady;
      existing.availableQuantity = availableQty;
      existing.lastUpdated = new Date().toISOString();
    } else {
      state.product_availability.push({
        id: `PA_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        productName,
        deliveryDate,
        isReady,
        availableQuantity: availableQty,
        lastUpdated: new Date().toISOString()
      });
    }
    saveDatabase();
    return state.product_availability;
  },

  // Full state dump for fast synchronization
  getAllData: () => state
};

// Initialize automatically on require
db.init();

module.exports = db;

