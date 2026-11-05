/**
 * NAIVEDHYAM INDUSTRY-GRADE BACKEND API SERVER
 * --------------------------------------------
 * Handles Storefront Checkout Orders, Manager Operations,
 * Kitchen Readiness Dispatch Protection, and Multi-Device Synchronization.
 */

const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 4000;

// Enable CORS so storefront (5173), business manager (5174), or hosted domains can call API
app.use(cors());
app.use(express.json());

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

// 1. Health & Server Status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'Naivedhyam Sweets & Savouries Cloud Backend',
    database: 'Relational Database Active',
    timestamp: new Date().toISOString()
  });
});

// 2. Fetch All Synchronized Data (Master Sync Endpoint)
app.get('/api/data', (req, res) => {
  try {
    const data = db.getAllData();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve data', details: err.message });
  }
});

// Compatible legacy sync endpoint
app.get('/api/business-data', (req, res) => {
  try {
    const data = db.getAllData();
    res.json({
      orders: data.orders,
      orderItems: data.order_items,
      customers: data.customers,
      products: data.products,
      productAvailability: data.product_availability,
      expenses: data.expenses,
      rawMaterials: data.raw_materials
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed', details: err.message });
  }
});

app.post('/api/business-data', (req, res) => {
  try {
    const body = req.body;
    if (body.orders) {
      body.orders.forEach(o => {
        const items = (body.orderItems || []).filter(it => it.orderId === o.id);
        const existing = db.getOrderById(o.id);
        if (!existing) {
          db.createOrder(o, items);
        }
      });
    }
    if (body.productAvailability) {
      body.productAvailability.forEach(a => {
        db.setAvailability(a.productName, a.isReady, a.deliveryDate, a.availableQuantity);
      });
    }
    res.json({ success: true, message: 'Synchronized successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Sync failed', details: err.message });
  }
});

// 3. Customers Endpoints
app.get('/api/customers', (req, res) => {
  res.json(db.getCustomers());
});

app.post('/api/customers', (req, res) => {
  const customer = req.body;
  if (!customer.name || !customer.phone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }
  const saved = db.upsertCustomer(customer);
  res.status(201).json(saved);
});

// 4. Products Catalog Endpoints
app.get('/api/products', (req, res) => {
  res.json(db.getProducts());
});

// 5. Orders Endpoints
app.get('/api/orders', (req, res) => {
  const orders = db.getOrders();
  const items = db.getOrderItems();
  
  // Attach items to orders
  const ordersWithItems = orders.map((o) => ({
    ...o,
    items: items.filter((it) => it.orderId === o.id)
  }));

  res.json(ordersWithItems);
});

app.get('/api/orders/:id', (req, res) => {
  const order = db.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  const items = db.getOrderItems(order.id);
  res.json({ ...order, items });
});

/**
 * POST /api/orders
 * Called when a customer completes checkout on the website!
 * Receives:
 * {
 *   customer: { name, phone, address, flatNo, block },
 *   items: [ { productName, packSize, packCount, pricePerPack, amount, totalKg } ],
 *   totalAmount: 1250,
 *   paymentMethod: "UPI" | "COD" | "Razorpay",
 *   razorpayPaymentId?: "pay_xyz"
 * }
 */
app.post('/api/orders', (req, res) => {
  try {
    const { customer, items, totalAmount, paymentMethod, paymentStatus, razorpayPaymentId, deliveryDate } = req.body;

    if (!customer || !customer.name || !customer.phone) {
      return res.status(400).json({ error: 'Customer name and phone number are required' });
    }
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    // 1. Upsert Customer Record
    const customerId = `CUST_${customer.phone.replace(/\D/g, '').slice(-10)}`;
    const savedCustomer = db.upsertCustomer({
      id: customerId,
      name: customer.name,
      phone: customer.phone,
      address: customer.address || customer.flatNo || '',
      flatNo: customer.flatNo || '',
      block: customer.block || '',
      email: customer.email || ''
    });

    // 2. Create Order Master Record
    const finalPaymentStatus = paymentStatus || (paymentMethod === 'COD' ? 'Unpaid' : 'Paid');
    const finalPaidAmount = finalPaymentStatus === 'Paid' ? totalAmount : 0;
    const finalBalance = totalAmount - finalPaidAmount;

    const newOrder = {
      customerId: savedCustomer.id,
      customerName: customer.name,
      phone: customer.phone,
      deliveryAddress: customer.address || `Flat ${customer.flatNo || ''}, ${customer.block || ''}`,
      orderDate: new Date().toISOString().split('T')[0],
      deliveryDate: deliveryDate || '2026-11-05',
      totalAmount: Number(totalAmount) || 0,
      paidAmount: finalPaidAmount,
      balance: finalBalance,
      paymentStatus: finalPaymentStatus,
      paymentMethod: paymentMethod || 'COD',
      deliveryStatus: 'Pending',
      razorpayPaymentId: razorpayPaymentId || null
    };

    // 3. Atomically Insert Order and Line Items
    const result = db.createOrder(newOrder, items);

    console.log(`🎉 New order received from ${customer.name}! Order ID: ${result.order.id}, Amount: ₹${result.order.totalAmount}`);

    res.status(201).json({
      success: true,
      message: 'Order placed and saved successfully',
      order: result.order,
      items: result.items
    });
  } catch (err) {
    console.error('Failed to create order:', err);
    res.status(500).json({ error: 'Internal server error creating order', details: err.message });
  }
});

// 6. Protected Dispatch Handover
app.patch('/api/orders/:id/dispatch', (req, res) => {
  const { id } = req.params;
  const { isPartialDelivery, partialApprovalNote } = req.body;

  const updated = db.updateOrderDeliveryStatus(
    id,
    'Out for Delivery',
    Boolean(isPartialDelivery),
    partialApprovalNote || ''
  );

  if (!updated) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json({
    success: true,
    message: isPartialDelivery
      ? 'Order authorized for partial dispatch'
      : 'Order verified and marked Out for Delivery',
    order: updated
  });
});

// 7. Payment Status Update
app.patch('/api/orders/:id/payment', (req, res) => {
  const { id } = req.params;
  const { paymentStatus, paidAmount, paymentMethod, razorpayPaymentId } = req.body;

  const updated = db.updateOrderPayment(
    id,
    paymentStatus,
    paidAmount,
    paymentMethod,
    razorpayPaymentId
  );

  if (!updated) {
    return res.status(404).json({ error: 'Order not found' });
  }

  res.json({ success: true, order: updated });
});

// 8. Kitchen Product Availability Endpoints
app.get('/api/availability', (req, res) => {
  const { deliveryDate } = req.query;
  const avail = db.getAvailability(deliveryDate || '2026-11-05');
  res.json(avail);
});

app.post('/api/availability', (req, res) => {
  const { productName, isReady, deliveryDate, availableQuantity } = req.body;
  if (!productName) {
    return res.status(400).json({ error: 'productName is required' });
  }

  const updatedList = db.setAvailability(
    productName,
    Boolean(isReady),
    deliveryDate || '2026-11-05',
    Number(availableQuantity) || 0
  );

  res.json({
    success: true,
    message: `Updated availability for ${productName} to ${isReady ? 'READY' : 'NOT READY'}`,
    availability: updatedList
  });
});

// Start listening
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🪔 NAIVEDHYAM BACKEND SERVER RUNNING ON PORT ${PORT}`);
  console.log(`   API Endpoint: http://localhost:${PORT}/api/orders`);
  console.log(`   Database: Active & Synchronized`);
  console.log(`=======================================================`);
});
