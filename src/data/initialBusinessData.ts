// Naivedhyam Business Management Initial Seed Data
// Sourced directly from Naivedhyam_Business_Manager.xlsx

export interface ManagedOrder {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  deliveryAddress: string;
  orderDate: string;
  deliveryDate: string;
  channel: string;
  itemsCount: number;
  totalKg: number;
  totalAmount: number;
  amountPaid: number;
  balance: number;
  paymentStatus: 'Paid' | 'Pending' | 'Partial';
  deliveryStatus: 'Pending' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  notes: string;
  paymentMethod?: 'Razorpay (Test)' | 'Cash on Delivery' | 'WhatsApp UPI' | 'Bank Transfer';
  razorpayPaymentId?: string;
}

export interface ManagedOrderItem {
  id: string;
  orderId: string;
  productName: string;
  packSize: number; // in kg e.g. 0.25, 0.5, 1
  packCount: number;
  totalKg: number;
  pricePerPack: number;
  amount: number;
  deliveryDate: string;
}

export interface ManagedCustomer {
  id: string;
  name: string;
  phone: string;
  block: string;
  floor: string;
  flat: string;
  deliveryAddress: string;
  totalOrders: number;
  totalSpend: number;
  lastDeliveryDate: string;
  tier: 'Regular' | 'Gold' | 'VIP';
  notes: string;
}

export interface ManagedProduct {
  id: string;
  name: string;
  category: string;
  price250g: number;
  price500g: number;
  price1kg: number;
  costPerKg: number;
  kgSold: number;
  revenue: number;
  status: 'Active' | 'Inactive';
}

export interface ManagedRawMaterial {
  id: string;
  date: string;
  item: string;
  qty: number;
  unit: string;
  totalCost: number;
  costPerUnit: number;
  supplier: string;
  notes: string;
}

export interface ManagedExpense {
  id: string;
  date: string;
  category: 'Packaging' | 'Gas / Fuel' | 'Labour' | 'Delivery' | 'Marketing' | 'Other';
  description: string;
  amount: number;
  paymentMode: 'Cash' | 'UPI' | 'Bank Transfer';
  notes: string;
}

export interface ProductAvailabilityItem {
  productName: string;
  isReady: boolean;
  availableQtyKg?: number;
  lastUpdated: string;
  notes?: string;
}

export interface BusinessDataset {
  orders: ManagedOrder[];
  orderItems: ManagedOrderItem[];
  customers: ManagedCustomer[];
  products: ManagedProduct[];
  rawMaterials: ManagedRawMaterial[];
  expenses: ManagedExpense[];
  productAvailability?: Record<string, ProductAvailabilityItem>;
  lastUpdated: string;
}

export const initialOrders: ManagedOrder[] = [
  {
    "id": "O001",
    "customerId": "C001",
    "customerName": "Radhakrishnan Nadarajan",
    "phone": "9444992139",
    "deliveryAddress": "A-4-F",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 5,
    "totalKg": 2,
    "totalAmount": 1300,
    "amountPaid": 1300,
    "balance": 0,
    "paymentStatus": "Paid",
    "deliveryStatus": "Pending",
    "notes": "Marked PAID. Delivery time 10 AM."
  },
  {
    "id": "O002",
    "customerId": "C002",
    "customerName": "Raji",
    "phone": "9445352957",
    "deliveryAddress": "A-4-L",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 2,
    "totalKg": 1,
    "totalAmount": 550,
    "amountPaid": 0,
    "balance": 550,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  },
  {
    "id": "O003",
    "customerId": "C003",
    "customerName": "C Balaji",
    "phone": "",
    "deliveryAddress": "Chennai",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 4,
    "totalKg": 1.75,
    "totalAmount": 1380,
    "amountPaid": 0,
    "balance": 1380,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  },
  {
    "id": "O004",
    "customerId": "C004",
    "customerName": "M Baskar",
    "phone": "9790700765",
    "deliveryAddress": "E-1-I",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 2,
    "totalKg": 0.5,
    "totalAmount": 440,
    "amountPaid": 0,
    "balance": 440,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  },
  {
    "id": "O005",
    "customerId": "C005",
    "customerName": "Vijaya Mami",
    "phone": "9790534515",
    "deliveryAddress": "D-2-C",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 4,
    "totalKg": 1.35,
    "totalAmount": 1000,
    "amountPaid": 0,
    "balance": 1000,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": "Notebook shows 'paid -50' \u2013 confirm amount received. Thenkuzhal written as 350 g but priced as 250 g so the total matches the \u20b9950 written."
  },
  {
    "id": "O006",
    "customerId": "C006",
    "customerName": "Meena",
    "phone": "9445415393",
    "deliveryAddress": "G-3-B",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 4,
    "totalKg": 1.25,
    "totalAmount": 850,
    "amountPaid": 0,
    "balance": 850,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  },
  {
    "id": "O007",
    "customerId": "C007",
    "customerName": "Rammoorthi",
    "phone": "8197843937",
    "deliveryAddress": "G-4-B",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 3,
    "totalKg": 0.75,
    "totalAmount": 640,
    "amountPaid": 0,
    "balance": 640,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  },
  {
    "id": "O008",
    "customerId": "C008",
    "customerName": "N Ramnathan",
    "phone": "9962333954",
    "deliveryAddress": "D-3-C",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 3,
    "totalKg": 4,
    "totalAmount": 3000,
    "amountPaid": 3000,
    "balance": 0,
    "paymentStatus": "Paid",
    "deliveryStatus": "Pending",
    "notes": "Marked PAID."
  },
  {
    "id": "O009",
    "customerId": "C009",
    "customerName": "Srivatsam - NEW",
    "phone": "8939902384",
    "deliveryAddress": "Srivatsam--",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 3,
    "totalKg": 1.5,
    "totalAmount": 875,
    "amountPaid": 0,
    "balance": 875,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  },
  {
    "id": "O010",
    "customerId": "C010",
    "customerName": "Abhinaya - Srivatsam",
    "phone": "",
    "deliveryAddress": "Srivatsam--",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 2,
    "totalKg": 1,
    "totalAmount": 550,
    "amountPaid": 0,
    "balance": 550,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  },
  {
    "id": "O011",
    "customerId": "C011",
    "customerName": "Sivakami Mami",
    "phone": "",
    "deliveryAddress": "C-5-A",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 4,
    "totalKg": 2,
    "totalAmount": 1350,
    "amountPaid": 0,
    "balance": 1350,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  },
  {
    "id": "O012",
    "customerId": "C012",
    "customerName": "M Kurumoorthi",
    "phone": "9551289678",
    "deliveryAddress": "Not recorded",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 8,
    "totalKg": 2,
    "totalAmount": 1440,
    "amountPaid": 0,
    "balance": 1440,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": "Notebook total unclear (\u20b91,437 / \u20b91,440); sheet total is \u20b91,440."
  },
  {
    "id": "O013",
    "customerId": "C013",
    "customerName": "Maithili Mami",
    "phone": "",
    "deliveryAddress": "D-2-I",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 4,
    "totalKg": 1.5,
    "totalAmount": 1000,
    "amountPaid": 0,
    "balance": 1000,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": "Mixture Special."
  },
  {
    "id": "O014",
    "customerId": "C014",
    "customerName": "Poornima T",
    "phone": "9441187944",
    "deliveryAddress": "A-3-H",
    "orderDate": "2026-11-03",
    "deliveryDate": "2026-11-05",
    "channel": "WhatsApp",
    "itemsCount": 2,
    "totalKg": 1.5,
    "totalAmount": 1100,
    "amountPaid": 0,
    "balance": 1100,
    "paymentStatus": "Pending",
    "deliveryStatus": "Pending",
    "notes": ""
  }
];

export const initialOrderItems: ManagedOrderItem[] = [
  {
    "id": "L001",
    "orderId": "O001",
    "productName": "7 Cup Cake",
    "packSize": 0.25,
    "packCount": 2,
    "totalKg": 0.5,
    "pricePerPack": 200,
    "amount": 400,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L002",
    "orderId": "O001",
    "productName": "Mixture",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 325,
    "amount": 325,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L003",
    "orderId": "O001",
    "productName": "Omapodi",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 125,
    "amount": 125,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L004",
    "orderId": "O001",
    "productName": "Mullu Murukku",
    "packSize": 0.25,
    "packCount": 2,
    "totalKg": 0.5,
    "pricePerPack": 150,
    "amount": 300,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L005",
    "orderId": "O001",
    "productName": "Thenkuzhal Murukku",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 150,
    "amount": 150,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L006",
    "orderId": "O002",
    "productName": "Mullu Murukku",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 300,
    "amount": 300,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L007",
    "orderId": "O002",
    "productName": "Omapodi",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 250,
    "amount": 250,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L008",
    "orderId": "O003",
    "productName": "Rava Laddu",
    "packSize": 0.25,
    "packCount": 2,
    "totalKg": 0.5,
    "pricePerPack": 175,
    "amount": 350,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L009",
    "orderId": "O003",
    "productName": "Mullu Murukku",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 150,
    "amount": 150,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L010",
    "orderId": "O003",
    "productName": "Mixture",
    "packSize": 0.25,
    "packCount": 2,
    "totalKg": 0.5,
    "pricePerPack": 165,
    "amount": 330,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L011",
    "orderId": "O003",
    "productName": "Kaju Katli",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 550,
    "amount": 550,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L012",
    "orderId": "O004",
    "productName": "Kaju Katli",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 275,
    "amount": 275,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L013",
    "orderId": "O004",
    "productName": "Mixture",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 165,
    "amount": 165,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L014",
    "orderId": "O005",
    "productName": "7 Cup Cake",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 200,
    "amount": 200,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L015",
    "orderId": "O005",
    "productName": "Kaju Katli",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 275,
    "amount": 275,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L016",
    "orderId": "O005",
    "productName": "Mixture",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 325,
    "amount": 325,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L017",
    "orderId": "O005",
    "productName": "Thenkuzhal Murukku",
    "packSize": 0.35,
    "packCount": 1,
    "totalKg": 0.35,
    "pricePerPack": 200,
    "amount": 200,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L018",
    "orderId": "O006",
    "productName": "Kaju Katli",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 275,
    "amount": 275,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L019",
    "orderId": "O006",
    "productName": "Rava Laddu",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 175,
    "amount": 175,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L020",
    "orderId": "O006",
    "productName": "Thenkuzhal Murukku",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 150,
    "amount": 150,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L021",
    "orderId": "O006",
    "productName": "Omapodi",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 250,
    "amount": 250,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L022",
    "orderId": "O007",
    "productName": "7 Cup Cake",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 200,
    "amount": 200,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L023",
    "orderId": "O007",
    "productName": "Kaju Katli",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 275,
    "amount": 275,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L024",
    "orderId": "O007",
    "productName": "Mixture",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 165,
    "amount": 165,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L025",
    "orderId": "O008",
    "productName": "Payatham Laddu",
    "packSize": 1,
    "packCount": 2,
    "totalKg": 2,
    "pricePerPack": 800,
    "amount": 1600,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L026",
    "orderId": "O008",
    "productName": "7 Cup Cake",
    "packSize": 1,
    "packCount": 1,
    "totalKg": 1,
    "pricePerPack": 800,
    "amount": 800,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L027",
    "orderId": "O008",
    "productName": "Thenkuzhal Murukku",
    "packSize": 1,
    "packCount": 1,
    "totalKg": 1,
    "pricePerPack": 600,
    "amount": 600,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L028",
    "orderId": "O009",
    "productName": "Thenkuzhal Murukku",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 300,
    "amount": 300,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L029",
    "orderId": "O009",
    "productName": "Mixture",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 325,
    "amount": 325,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L030",
    "orderId": "O009",
    "productName": "Omapodi",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 250,
    "amount": 250,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L031",
    "orderId": "O010",
    "productName": "Thenkuzhal Murukku",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 300,
    "amount": 300,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L032",
    "orderId": "O010",
    "productName": "Omapodi",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 250,
    "amount": 250,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L033",
    "orderId": "O011",
    "productName": "Payatham Laddu",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 400,
    "amount": 400,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L034",
    "orderId": "O011",
    "productName": "7 Cup Cake",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 400,
    "amount": 400,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L035",
    "orderId": "O011",
    "productName": "Omapodi",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 250,
    "amount": 250,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L036",
    "orderId": "O011",
    "productName": "Mullu Murukku",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 300,
    "amount": 300,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L037",
    "orderId": "O012",
    "productName": "Kaju Katli",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 275,
    "amount": 275,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L038",
    "orderId": "O012",
    "productName": "7 Cup Cake",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 200,
    "amount": 200,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L039",
    "orderId": "O012",
    "productName": "Rava Laddu",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 175,
    "amount": 175,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L040",
    "orderId": "O012",
    "productName": "Payatham Laddu",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 200,
    "amount": 200,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L041",
    "orderId": "O012",
    "productName": "Mixture",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 165,
    "amount": 165,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L042",
    "orderId": "O012",
    "productName": "Mullu Murukku",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 150,
    "amount": 150,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L043",
    "orderId": "O012",
    "productName": "Thenkuzhal Murukku",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 150,
    "amount": 150,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L044",
    "orderId": "O012",
    "productName": "Omapodi",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 125,
    "amount": 125,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L045",
    "orderId": "O013",
    "productName": "7 Cup Cake",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 400,
    "amount": 400,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L046",
    "orderId": "O013",
    "productName": "Mixture",
    "packSize": 0.5,
    "packCount": 1,
    "totalKg": 0.5,
    "pricePerPack": 325,
    "amount": 325,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L047",
    "orderId": "O013",
    "productName": "Mullu Murukku",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 150,
    "amount": 150,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L048",
    "orderId": "O013",
    "productName": "Omapodi",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 125,
    "amount": 125,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L049",
    "orderId": "O014",
    "productName": "Kaju Katli",
    "packSize": 0.25,
    "packCount": 1,
    "totalKg": 0.25,
    "pricePerPack": 275,
    "amount": 275,
    "deliveryDate": "2026-11-05"
  },
  {
    "id": "L050",
    "orderId": "O014",
    "productName": "Mixture",
    "packSize": 0.25,
    "packCount": 5,
    "totalKg": 1.25,
    "pricePerPack": 165,
    "amount": 825,
    "deliveryDate": "2026-11-05"
  }
];

export const initialCustomers: ManagedCustomer[] = [
  {
    "id": "C001",
    "name": "Radhakrishnan Nadarajan",
    "phone": "9444992139",
    "block": "A",
    "floor": "4",
    "flat": "F",
    "deliveryAddress": "A-4-F",
    "totalOrders": 1,
    "totalSpend": 1300,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": "PAID"
  },
  {
    "id": "C002",
    "name": "Raji",
    "phone": "9445352957",
    "block": "A",
    "floor": "4",
    "flat": "L",
    "deliveryAddress": "A-4-L",
    "totalOrders": 1,
    "totalSpend": 550,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": ""
  },
  {
    "id": "C003",
    "name": "C Balaji",
    "phone": "",
    "block": "",
    "floor": "",
    "flat": "",
    "deliveryAddress": "Chennai",
    "totalOrders": 1,
    "totalSpend": 1380,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": ""
  },
  {
    "id": "C004",
    "name": "M Baskar",
    "phone": "9790700765",
    "block": "E",
    "floor": "1",
    "flat": "I",
    "deliveryAddress": "E-1-I",
    "totalOrders": 1,
    "totalSpend": 440,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": ""
  },
  {
    "id": "C005",
    "name": "Vijaya Mami",
    "phone": "9790534515",
    "block": "D",
    "floor": "2",
    "flat": "C",
    "deliveryAddress": "D-2-C",
    "totalOrders": 1,
    "totalSpend": 1000,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": ""
  },
  {
    "id": "C006",
    "name": "Meena",
    "phone": "9445415393",
    "block": "G",
    "floor": "3",
    "flat": "B",
    "deliveryAddress": "G-3-B",
    "totalOrders": 1,
    "totalSpend": 850,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": ""
  },
  {
    "id": "C007",
    "name": "Rammoorthi",
    "phone": "8197843937",
    "block": "G",
    "floor": "4",
    "flat": "B",
    "deliveryAddress": "G-4-B",
    "totalOrders": 1,
    "totalSpend": 640,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": ""
  },
  {
    "id": "C008",
    "name": "N Ramnathan",
    "phone": "9962333954",
    "block": "D",
    "floor": "3",
    "flat": "C",
    "deliveryAddress": "D-3-C",
    "totalOrders": 1,
    "totalSpend": 3000,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Gold",
    "notes": "Order marked PAID in notebook"
  },
  {
    "id": "C009",
    "name": "Srivatsam - NEW",
    "phone": "8939902384",
    "block": "Srivatsam",
    "floor": "",
    "flat": "",
    "deliveryAddress": "Srivatsam--",
    "totalOrders": 1,
    "totalSpend": 875,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": "Flat not written"
  },
  {
    "id": "C010",
    "name": "Abhinaya - Srivatsam",
    "phone": "",
    "block": "Srivatsam",
    "floor": "",
    "flat": "",
    "deliveryAddress": "Srivatsam--",
    "totalOrders": 1,
    "totalSpend": 550,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": "Flat / phone not written"
  },
  {
    "id": "C011",
    "name": "Sivakami Mami",
    "phone": "",
    "block": "C",
    "floor": "5",
    "flat": "A",
    "deliveryAddress": "C-5-A",
    "totalOrders": 1,
    "totalSpend": 1350,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": ""
  },
  {
    "id": "C012",
    "name": "M Kurumoorthi",
    "phone": "9551289678",
    "block": "",
    "floor": "",
    "flat": "",
    "deliveryAddress": "Not recorded",
    "totalOrders": 1,
    "totalSpend": 1440,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": "Flat not written"
  },
  {
    "id": "C013",
    "name": "Maithili Mami",
    "phone": "",
    "block": "D",
    "floor": "2",
    "flat": "I",
    "deliveryAddress": "D-2-I",
    "totalOrders": 1,
    "totalSpend": 1000,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": "Written as 'D Block 2 I'"
  },
  {
    "id": "C014",
    "name": "Poornima T",
    "phone": "9441187944",
    "block": "A",
    "floor": "3",
    "flat": "H",
    "deliveryAddress": "A-3-H",
    "totalOrders": 1,
    "totalSpend": 1100,
    "lastDeliveryDate": "2026-11-05",
    "tier": "Regular",
    "notes": ""
  }
];

export const initialProducts: ManagedProduct[] = [
  {
    "id": "P01",
    "name": "7 Cup Cake",
    "category": "Sweet",
    "price250g": 200,
    "price500g": 400,
    "price1kg": 800,
    "costPerKg": 0,
    "kgSold": 3.25,
    "revenue": 2600,
    "status": "Active"
  },
  {
    "id": "P02",
    "name": "Mixture",
    "category": "Savoury (Karam)",
    "price250g": 165,
    "price500g": 325,
    "price1kg": 650,
    "costPerKg": 0,
    "kgSold": 4.5,
    "revenue": 2950,
    "status": "Active"
  },
  {
    "id": "P03",
    "name": "Omapodi",
    "category": "Savoury (Karam)",
    "price250g": 125,
    "price500g": 250,
    "price1kg": 500,
    "costPerKg": 0,
    "kgSold": 3.25,
    "revenue": 1625,
    "status": "Active"
  },
  {
    "id": "P04",
    "name": "Mullu Murukku",
    "category": "Savoury (Karam)",
    "price250g": 150,
    "price500g": 300,
    "price1kg": 600,
    "costPerKg": 0,
    "kgSold": 2.25,
    "revenue": 1350,
    "status": "Active"
  },
  {
    "id": "P05",
    "name": "Thenkuzhal Murukku",
    "category": "Savoury (Karam)",
    "price250g": 150,
    "price500g": 300,
    "price1kg": 600,
    "costPerKg": 0,
    "kgSold": 3.1,
    "revenue": 1850,
    "status": "Active"
  },
  {
    "id": "P06",
    "name": "Kaju Katli",
    "category": "Sweet",
    "price250g": 275,
    "price500g": 550,
    "price1kg": 1100,
    "costPerKg": 0,
    "kgSold": 2,
    "revenue": 2200,
    "status": "Active"
  },
  {
    "id": "P07",
    "name": "Rava Laddu",
    "category": "Sweet",
    "price250g": 175,
    "price500g": 350,
    "price1kg": 700,
    "costPerKg": 0,
    "kgSold": 1,
    "revenue": 700,
    "status": "Active"
  },
  {
    "id": "P08",
    "name": "Payatham Laddu",
    "category": "Sweet",
    "price250g": 200,
    "price500g": 400,
    "price1kg": 800,
    "costPerKg": 0,
    "kgSold": 2.75,
    "revenue": 2200,
    "status": "Active"
  },
  {
    "id": "P09",
    "name": "Mysore Pak",
    "category": "Sweet",
    "price250g": 0,
    "price500g": 0,
    "price1kg": 0,
    "costPerKg": 0,
    "kgSold": 0,
    "revenue": 0,
    "status": "Active"
  }
];

export const initialRawMaterials: ManagedRawMaterial[] = [
  {
    "id": "RM001",
    "date": "2026-11-03",
    "item": "Sugar",
    "qty": 2,
    "unit": "kg",
    "totalCost": 124,
    "costPerUnit": 62,
    "supplier": "Local Wholesale Market",
    "notes": ""
  },
  {
    "id": "RM002",
    "date": "2026-11-03",
    "item": "Urad dal",
    "qty": 2,
    "unit": "kg",
    "totalCost": 296,
    "costPerUnit": 148,
    "supplier": "Local Wholesale Market",
    "notes": ""
  },
  {
    "id": "RM003",
    "date": "2026-11-03",
    "item": "Besan (gram flour)",
    "qty": 5,
    "unit": "kg",
    "totalCost": 780,
    "costPerUnit": 156,
    "supplier": "Local Wholesale Market",
    "notes": ""
  },
  {
    "id": "RM004",
    "date": "2026-11-03",
    "item": "Sunflower oil (Gold Winner)",
    "qty": 5,
    "unit": "L",
    "totalCost": 900,
    "costPerUnit": 180,
    "supplier": "Local Wholesale Market",
    "notes": ""
  },
  {
    "id": "RM005",
    "date": "2026-11-03",
    "item": "Unidentified item 5",
    "qty": 100,
    "unit": "g",
    "totalCost": 56,
    "costPerUnit": 0.56,
    "supplier": "Local Wholesale Market",
    "notes": "Item name unreadable; quantity written as '100' (unit unclear, assumed g)."
  },
  {
    "id": "RM006",
    "date": "2026-11-03",
    "item": "Chilli powder",
    "qty": 0.25,
    "unit": "kg",
    "totalCost": 105,
    "costPerUnit": 420,
    "supplier": "Local Wholesale Market",
    "notes": ""
  },
  {
    "id": "RM007",
    "date": "2026-11-03",
    "item": "Ghee",
    "qty": 2,
    "unit": "L",
    "totalCost": 1800,
    "costPerUnit": 900,
    "supplier": "Local Wholesale Market",
    "notes": "Read as ghee, 2 L at \u20b9900 \u2013 please confirm."
  },
  {
    "id": "RM008",
    "date": "2026-11-03",
    "item": "Unidentified item 8",
    "qty": 2,
    "unit": "kg",
    "totalCost": 1800,
    "costPerUnit": 900,
    "supplier": "Local Wholesale Market",
    "notes": "Item name unreadable (2 kg for \u20b91,800 = \u20b9900/kg; could be cashew)."
  },
  {
    "id": "RM009",
    "date": "2026-11-03",
    "item": "Moong dal (payatham paruppu)",
    "qty": 2,
    "unit": "kg",
    "totalCost": 260,
    "costPerUnit": 130,
    "supplier": "Local Wholesale Market",
    "notes": "Please confirm item name."
  },
  {
    "id": "RM010",
    "date": "2026-11-03",
    "item": "Rava (semolina)",
    "qty": 1,
    "unit": "kg",
    "totalCost": 88,
    "costPerUnit": 88,
    "supplier": "Local Wholesale Market",
    "notes": ""
  },
  {
    "id": "RM011",
    "date": "2026-11-03",
    "item": "Roasted gram (pottukadalai)",
    "qty": 1,
    "unit": "kg",
    "totalCost": 136,
    "costPerUnit": 136,
    "supplier": "Local Wholesale Market",
    "notes": "Please confirm item name."
  },
  {
    "id": "RM012",
    "date": "2026-11-03",
    "item": "Groundnut (verify)",
    "qty": 0,
    "unit": "kg",
    "totalCost": 240,
    "costPerUnit": 0,
    "supplier": "Local Wholesale Market",
    "notes": "Item name unclear and no quantity written."
  }
];

export const initialExpenses: ManagedExpense[] = [
  {
    "id": "EXP001",
    "date": "2026-11-02",
    "category": "Packaging",
    "description": "Sweet gift boxes & tamper-evident pouches (250g/500g)",
    "amount": 1450,
    "paymentMode": "UPI",
    "notes": "Wholesale pack of 200 boxes"
  },
  {
    "id": "EXP002",
    "date": "2026-11-03",
    "category": "Gas / Fuel",
    "description": "Commercial LPG cylinder refill for sweets boiling",
    "amount": 1850,
    "paymentMode": "Cash",
    "notes": "Receipt logged with vendor"
  },
  {
    "id": "EXP003",
    "date": "2026-11-03",
    "category": "Labour",
    "description": "Master Halwai & assistant daily preparation wages",
    "amount": 2200,
    "paymentMode": "Cash",
    "notes": "Festival season batch production"
  }
];

export const initialProductAvailability: Record<string, ProductAvailabilityItem> = {
  '7 Cup Cake': {
    productName: '7 Cup Cake',
    isReady: true,
    availableQtyKg: 3.5,
    lastUpdated: '2026-11-05T06:00:00.000Z',
    notes: 'Freshly cut and packed'
  },
  'Kaju Katli': {
    productName: 'Kaju Katli',
    isReady: true,
    availableQtyKg: 4.0,
    lastUpdated: '2026-11-05T06:30:00.000Z',
    notes: 'Premium diamond cut with silver vark'
  },
  'Mixture': {
    productName: 'Mixture',
    isReady: true,
    availableQtyKg: 5.0,
    lastUpdated: '2026-11-05T07:00:00.000Z',
    notes: 'Crisp batch with roasted cashews & curry leaves'
  },
  'Mullu Murukku': {
    productName: 'Mullu Murukku',
    isReady: true,
    availableQtyKg: 2.5,
    lastUpdated: '2026-11-05T07:30:00.000Z',
    notes: 'Golden butter murukku packed'
  },
  'Rava Laddu': {
    productName: 'Rava Laddu',
    isReady: true,
    availableQtyKg: 3.0,
    lastUpdated: '2026-11-05T08:00:00.000Z',
    notes: 'Desi ghee rolled with dry fruits'
  },
  'Payatham Laddu': {
    productName: 'Payatham Laddu',
    isReady: true,
    availableQtyKg: 2.0,
    lastUpdated: '2026-11-05T08:30:00.000Z',
    notes: 'Authentic moong dal laddus ready'
  },
  'Omapodi': {
    productName: 'Omapodi',
    isReady: false,
    availableQtyKg: 0,
    lastUpdated: '2026-11-05T09:00:00.000Z',
    notes: 'Deep frying underway in kitchen kettle #2'
  },
  'Thenkuzhal Murukku': {
    productName: 'Thenkuzhal Murukku',
    isReady: false,
    availableQtyKg: 0,
    lastUpdated: '2026-11-05T09:00:00.000Z',
    notes: 'Dough kneading in progress for next batch'
  }
};

export const initialBusinessData: BusinessDataset = {
  orders: initialOrders,
  orderItems: initialOrderItems,
  customers: initialCustomers,
  products: initialProducts,
  rawMaterials: initialRawMaterials,
  expenses: initialExpenses,
  productAvailability: initialProductAvailability,
  lastUpdated: new Date().toISOString()
};
