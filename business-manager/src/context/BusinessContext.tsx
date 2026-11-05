import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  ManagedOrder,
  ManagedOrderItem,
  ManagedCustomer,
  ManagedProduct,
  ManagedRawMaterial,
  ManagedExpense,
  BusinessDataset,
  ProductAvailabilityItem,
  initialProductAvailability,
  initialBusinessData,
} from '../data/initialBusinessData';

const STORAGE_KEY = 'naivedhyam_business_data_v2';
const SYNC_CHANNEL_NAME = 'naivedhyam_business_sync_channel';

export const normalizeProductName = (name: string): string => {
  if (!name) return '';
  const clean = name.trim().toLowerCase();

  if (clean.includes('7 cup') || clean.includes('seven cup')) return '7 Cup Cake';
  if (clean.includes('kaju') || clean.includes('katli') || clean.includes('cashew')) return 'Kaju Katli';
  if (clean.includes('mixture') || clean.includes('madras mixture')) return 'Mixture';
  if (clean.includes('mullu') || clean.includes('magizhampoo')) return 'Mullu Murukku';
  if (clean.includes('rava') && (clean.includes('laddu') || clean.includes('ladoo'))) return 'Rava Laddu';
  if (
    (clean.includes('payatham') || clean.includes('pyatham') || clean.includes('paayatham') || clean.includes('moong')) &&
    (clean.includes('laddu') || clean.includes('ladoo'))
  ) {
    return 'Payatham Laddu';
  }
  if (clean.includes('omapodi') || clean.includes('oma podi')) return 'Omapodi';
  if (clean.includes('thenkuzhal') || clean.includes('thenkuzhal murukku')) return 'Thenkuzhal Murukku';

  return name.trim();
};

export type OrderReadinessStatus = 'FULLY_READY' | 'PARTIALLY_READY' | 'NOT_READY';

export interface OrderReadinessDetail {
  order: ManagedOrder;
  status: OrderReadinessStatus;
  items: ManagedOrderItem[];
  readyItems: ManagedOrderItem[];
  unavailableItems: ManagedOrderItem[];
  readyProductsCount: number;
  totalProductsCount: number;
  totalWeightKg: number;
  readyWeightKg: number;
  unavailableWeightKg: number;
  allProductsReady: boolean;
}

export interface KitchenProductionSummaryItem {
  productName: string;
  totalRequiredKg: number;
  totalPacks: number;
  packs250g: number;
  packs500g: number;
  packs1kg: number;
  isReady: boolean;
  preparedKg: number;
  remainingKg: number;
  ordersWaitingCount: number;
  lastUpdated: string;
  notes?: string;
}

export interface ProductionPlanItem {
  productName: string;
  packs250g: number;
  packs500g: number;
  packs1kg: number;
  totalKg: number;
  revenue: number;
}

export interface ProductSalesStat {
  name: string;
  revenue: number;
  kg: number;
  percentage: number;
}

export interface BlockSalesStat {
  block: string;
  orders: number;
  revenue: number;
}

interface BusinessContextType {
  orders: ManagedOrder[];
  orderItems: ManagedOrderItem[];
  customers: ManagedCustomer[];
  products: ManagedProduct[];
  rawMaterials: ManagedRawMaterial[];
  expenses: ManagedExpense[];

  // Aggregated Metrics
  totalOrders: number;
  totalRevenue: number;
  totalCollected: number;
  totalOutstanding: number;
  totalKgSold: number;
  averageOrderValue: number;
  totalExpenses: number;
  rawMaterialSpend: number;
  netProfit: number;
  marginPercent: number;
  pendingDeliveries: number;
  productionPlan: ProductionPlanItem[];
  salesByProduct: ProductSalesStat[];
  salesByBlock: BlockSalesStat[];

  // CRUD Operations - Orders
  createOrder: (order: Omit<ManagedOrder, 'id'>, items: Omit<ManagedOrderItem, 'id' | 'orderId'>[]) => ManagedOrder;
  updateOrder: (orderId: string, updates: Partial<ManagedOrder>) => void;
  deleteOrder: (orderId: string) => void;
  updateOrderStatus: (
    orderId: string,
    deliveryStatus?: ManagedOrder['deliveryStatus'],
    paymentStatus?: ManagedOrder['paymentStatus']
  ) => void;

  // CRUD Operations - Order Items
  createOrderItem: (item: Omit<ManagedOrderItem, 'id'>) => void;
  updateOrderItem: (itemId: string, updates: Partial<ManagedOrderItem>) => void;
  deleteOrderItem: (itemId: string) => void;

  // CRUD Operations - Customers
  createCustomer: (customer: Omit<ManagedCustomer, 'id'>) => ManagedCustomer;
  updateCustomer: (customerId: string, updates: Partial<ManagedCustomer>) => void;
  deleteCustomer: (customerId: string) => void;

  // CRUD Operations - Products
  createProduct: (product: Omit<ManagedProduct, 'id'>) => ManagedProduct;
  updateProduct: (productId: string, updates: Partial<ManagedProduct>) => void;
  deleteProduct: (productId: string) => void;

  // CRUD Operations - Raw Materials
  createRawMaterial: (material: Omit<ManagedRawMaterial, 'id'>) => void;
  updateRawMaterial: (materialId: string, updates: Partial<ManagedRawMaterial>) => void;
  deleteRawMaterial: (materialId: string) => void;

  // CRUD Operations - Expenses
  createExpense: (expense: Omit<ManagedExpense, 'id'>) => void;
  updateExpense: (expenseId: string, updates: Partial<ManagedExpense>) => void;
  deleteExpense: (expenseId: string) => void;

  // Product Availability & Full Order Readiness
  productAvailability: Record<string, ProductAvailabilityItem>;
  updateProductAvailability: (productName: string, isReady: boolean, availableQtyKg?: number, notes?: string) => void;
  orderReadinessList: OrderReadinessDetail[];
  fullyReadyOrders: OrderReadinessDetail[];
  partiallyReadyOrders: OrderReadinessDetail[];
  notReadyOrders: OrderReadinessDetail[];
  readyToDispatchRevenue: number;
  productsYetToBePreparedCount: number;
  kitchenProductionSummary: KitchenProductionSummaryItem[];
  markOrderDispatched: (orderId: string, isPartial?: boolean, notes?: string) => void;

  // Utilities
  resetToExcelData: () => void;
  exportDataToJson: () => string;
  exportOrdersToCsv: () => string;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lastSyncedJson = React.useRef<string>('');

  const [data, setData] = useState<BusinessDataset>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.orders) && parsed.orders.length > 0) {
          if (!parsed.productAvailability) {
            parsed.productAvailability = initialProductAvailability;
          }
          lastSyncedJson.current = JSON.stringify(parsed);
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to load saved business data, using defaults', e);
    }
    lastSyncedJson.current = JSON.stringify(initialBusinessData);
    return initialBusinessData;
  });

  // Cross-app / Cross-port synchronization
  useEffect(() => {
    const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(SYNC_CHANNEL_NAME) : null;

    const pullServerData = async () => {
      try {
        const res = await fetch('/api/business-data');
        if (res.ok) {
          const serverData = await res.json();
          if (serverData && Array.isArray(serverData.orders)) {
            const serverJson = JSON.stringify(serverData);
            if (serverJson !== lastSyncedJson.current) {
              lastSyncedJson.current = serverJson;
              setData(serverData);
              try {
                localStorage.setItem(STORAGE_KEY, serverJson);
              } catch (e) {}
            }
          }
        } else if (res.status === 404) {
          // Push initial data to seed the file
          const currentJson = localStorage.getItem(STORAGE_KEY) || JSON.stringify(initialBusinessData);
          fetch('/api/business-data', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: currentJson,
          }).catch(() => {});
        }
      } catch (e) {
        // Fallback silently if offline or static host
      }
    };

    pullServerData();

    // Check periodically so orders placed from storefront appear in manager dashboard
    const timer = setInterval(pullServerData, 2000);

    const onFocus = () => pullServerData();
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onFocus);

    // Listen to BroadcastChannel across tabs
    const onBroadcast = (e: MessageEvent) => {
      if (e.data?.type === 'SYNC' && e.data?.payload) {
        const payloadJson = JSON.stringify(e.data.payload);
        if (payloadJson !== lastSyncedJson.current) {
          lastSyncedJson.current = payloadJson;
          setData(e.data.payload);
          try {
            localStorage.setItem(STORAGE_KEY, payloadJson);
          } catch (err) {}
        }
      }
    };
    channel?.addEventListener('message', onBroadcast);

    // Listen to storage events (same origin tabs)
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue && e.newValue !== lastSyncedJson.current) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed && Array.isArray(parsed.orders)) {
            lastSyncedJson.current = e.newValue;
            setData(parsed);
          }
        } catch (err) {}
      }
    };
    window.addEventListener('storage', onStorage);

    return () => {
      clearInterval(timer);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onFocus);
      channel?.removeEventListener('message', onBroadcast);
      window.removeEventListener('storage', onStorage);
      channel?.close();
    };
  }, []);

  // Save to localStorage, broadcast, and sync to server when data changes
  useEffect(() => {
    try {
      const json = JSON.stringify(data);
      localStorage.setItem(STORAGE_KEY, json);

      if (json !== lastSyncedJson.current) {
        lastSyncedJson.current = json;

        // Broadcast to other tabs
        if (typeof BroadcastChannel !== 'undefined') {
          try {
            const ch = new BroadcastChannel(SYNC_CHANNEL_NAME);
            ch.postMessage({ type: 'SYNC', payload: data });
            ch.close();
          } catch (e) {}
        }

        // Sync to server shared file
        fetch('/api/business-data', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: json,
        }).catch(() => {});
      }
    } catch (e) {
      console.error('Failed to persist business data', e);
    }
  }, [data]);

  // Computed Dashboard Metrics
  const metrics = useMemo(() => {
    const totalOrders = data.orders.length;
    const totalRevenue = data.orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
    const totalCollected = data.orders.reduce((sum, o) => sum + (Number(o.amountPaid) || 0), 0);
    const totalOutstanding = data.orders.reduce((sum, o) => sum + (Number(o.balance) || 0), 0);
    const totalKgSold = Math.round(data.orders.reduce((sum, o) => sum + (Number(o.totalKg) || 0), 0) * 100) / 100;
    const averageOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;

    const rawMaterialSpend = data.rawMaterials.reduce((sum, r) => sum + (Number(r.totalCost) || 0), 0);
    const totalExpenses = data.expenses.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
    const totalCosts = rawMaterialSpend + totalExpenses;
    const netProfit = totalRevenue - totalCosts;
    const marginPercent = totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0;

    const pendingDeliveries = data.orders.filter(
      (o) => o.deliveryStatus === 'Pending' || o.deliveryStatus === 'Out for Delivery'
    ).length;

    // Production Plan dynamic calculation
    const prodMap: Record<string, { p250: number; p500: number; p1kg: number; kg: number; rev: number }> = {};
    data.products.forEach((p) => {
      prodMap[p.name] = { p250: 0, p500: 0, p1kg: 0, kg: 0, rev: 0 };
    });

    data.orderItems.forEach((item) => {
      if (!prodMap[item.productName]) {
        prodMap[item.productName] = { p250: 0, p500: 0, p1kg: 0, kg: 0, rev: 0 };
      }
      const entry = prodMap[item.productName];
      if (item.packSize === 0.25 || item.packSize === 250) {
        entry.p250 += item.packCount;
      } else if (item.packSize === 0.5 || item.packSize === 500) {
        entry.p500 += item.packCount;
      } else if (item.packSize === 1 || item.packSize === 1000) {
        entry.p1kg += item.packCount;
      } else {
        entry.p250 += item.packCount;
      }
      entry.kg += item.totalKg || 0;
      entry.rev += item.amount || 0;
    });

    const productionPlan: ProductionPlanItem[] = Object.keys(prodMap).map((name) => ({
      productName: name,
      packs250g: prodMap[name].p250,
      packs500g: prodMap[name].p500,
      packs1kg: prodMap[name].p1kg,
      totalKg: Math.round(prodMap[name].kg * 100) / 100,
      revenue: prodMap[name].rev,
    }));

    // Sales by Product
    const salesByProduct: ProductSalesStat[] = Object.keys(prodMap)
      .map((name) => ({
        name,
        revenue: prodMap[name].rev,
        kg: Math.round(prodMap[name].kg * 100) / 100,
        percentage: totalRevenue > 0 ? Math.round((prodMap[name].rev / totalRevenue) * 100) : 0,
      }))
      .filter((p) => p.revenue > 0)
      .sort((a, b) => b.revenue - a.revenue);

    // Sales by Block
    const blockMap: Record<string, { orders: number; revenue: number }> = {};
    data.orders.forEach((o) => {
      let block = 'Direct / Delivery';
      const addr = (o.deliveryAddress || '').trim().toUpperCase();
      if (addr.startsWith('A-') || addr.startsWith('A ')) block = 'Block A (Koustubham)';
      else if (addr.startsWith('B-') || addr.startsWith('B ')) block = 'Block B (Koustubham)';
      else if (addr.startsWith('C-') || addr.startsWith('C ')) block = 'Block C (Koustubham)';
      else if (addr.startsWith('D-') || addr.startsWith('D ')) block = 'Block D (Koustubham)';
      else if (addr.startsWith('E-') || addr.startsWith('E ')) block = 'Block E (Koustubham)';
      else if (addr.startsWith('G-') || addr.startsWith('G ')) block = 'Block G (Koustubham)';
      else if (addr.toLowerCase().includes('srivatsam')) block = 'Srivatsam Community';
      else if (addr.toLowerCase().includes('chennai')) block = 'Chennai Outstation';

      if (!blockMap[block]) {
        blockMap[block] = { orders: 0, revenue: 0 };
      }
      blockMap[block].orders += 1;
      blockMap[block].revenue += Number(o.totalAmount) || 0;
    });

    const salesByBlock: BlockSalesStat[] = Object.keys(blockMap)
      .map((block) => ({
        block,
        orders: blockMap[block].orders,
        revenue: blockMap[block].revenue,
      }))
      .sort((a, b) => b.revenue - a.revenue);

    // ==========================================
    // Smart Full Order Readiness & Kitchen Summary
    // ==========================================
    const currentAvailability = data.productAvailability || initialProductAvailability;

    // 1. Order Readiness Calculation
    const orderReadinessList: OrderReadinessDetail[] = data.orders.map((order) => {
      const orderItemsList = data.orderItems.filter((i) => i.orderId === order.id);

      const readyItems = orderItemsList.filter((item) => {
        const norm = normalizeProductName(item.productName);
        return Boolean(currentAvailability[norm]?.isReady);
      });

      const unavailableItems = orderItemsList.filter((item) => {
        const norm = normalizeProductName(item.productName);
        return !currentAvailability[norm]?.isReady;
      });

      const readyWeightKg = Math.round(readyItems.reduce((sum, it) => sum + (Number(it.totalKg) || 0), 0) * 100) / 100;
      const unavailableWeightKg = Math.round(unavailableItems.reduce((sum, it) => sum + (Number(it.totalKg) || 0), 0) * 100) / 100;
      const totalWeightKg = Math.round(orderItemsList.reduce((sum, it) => sum + (Number(it.totalKg) || 0), 0) * 100) / 100 || order.totalKg || 0;

      let status: OrderReadinessStatus = 'NOT_READY';
      if (orderItemsList.length > 0 && unavailableItems.length === 0) {
        status = 'FULLY_READY';
      } else if (readyItems.length > 0) {
        status = 'PARTIALLY_READY';
      } else {
        status = 'NOT_READY';
      }

      return {
        order,
        status,
        items: orderItemsList,
        readyItems,
        unavailableItems,
        readyProductsCount: readyItems.length,
        totalProductsCount: orderItemsList.length,
        totalWeightKg,
        readyWeightKg,
        unavailableWeightKg,
        allProductsReady: status === 'FULLY_READY',
      };
    });

    const fullyReadyOrders = orderReadinessList.filter((r) => r.status === 'FULLY_READY');
    const partiallyReadyOrders = orderReadinessList.filter((r) => r.status === 'PARTIALLY_READY');
    const notReadyOrders = orderReadinessList.filter((r) => r.status === 'NOT_READY');

    // Ready to Dispatch Revenue (sum of totalAmount for Fully Ready orders that are pending/out)
    const readyToDispatchRevenue = fullyReadyOrders
      .filter((r) => r.order.deliveryStatus !== 'Delivered')
      .reduce((sum, r) => sum + (Number(r.order.totalAmount) || 0), 0);

    // Products Yet to Be Prepared: count of ordered products that are currently Not Ready
    const orderedProductNames = new Set(data.orderItems.map((i) => normalizeProductName(i.productName)));
    const productsYetToBePreparedCount = Array.from(orderedProductNames).filter((name) => {
      return !currentAvailability[name]?.isReady;
    }).length;

    // 2. Automatic Kitchen Production Summary
    const standardProducts = [
      '7 Cup Cake',
      'Kaju Katli',
      'Mixture',
      'Mullu Murukku',
      'Rava Laddu',
      'Payatham Laddu',
      'Omapodi',
      'Thenkuzhal Murukku',
    ];

    const allKnownProducts = Array.from(
      new Set([...standardProducts, ...data.products.map((p) => normalizeProductName(p.name))])
    );

    const kitchenProductionSummary: KitchenProductionSummaryItem[] = allKnownProducts.map((prodName) => {
      const matchingItems = data.orderItems.filter(
        (i) => normalizeProductName(i.productName) === prodName
      );

      const totalRequiredKg = Math.round(
        matchingItems.reduce((sum, it) => sum + (Number(it.totalKg) || 0), 0) * 100
      ) / 100;

      const packs250g = matchingItems.reduce(
        (sum, it) => (it.packSize === 0.25 || it.packSize === 250 ? sum + it.packCount : sum),
        0
      );
      const packs500g = matchingItems.reduce(
        (sum, it) => (it.packSize === 0.5 || it.packSize === 500 ? sum + it.packCount : sum),
        0
      );
      const packs1kg = matchingItems.reduce(
        (sum, it) => (it.packSize === 1 || it.packSize === 1000 ? sum + it.packCount : sum),
        0
      );
      const totalPacks = packs250g + packs500g + packs1kg;

      const avail = currentAvailability[prodName];
      const isReady = Boolean(avail?.isReady);

      const preparedKg = isReady
        ? (avail?.availableQtyKg !== undefined && avail.availableQtyKg > 0 ? avail.availableQtyKg : totalRequiredKg)
        : (avail?.availableQtyKg || 0);

      const remainingKg = isReady
        ? 0
        : Math.max(0, Math.round((totalRequiredKg - preparedKg) * 100) / 100);

      // Distinct active orders waiting for this product
      const ordersWaiting = new Set(
        data.orders
          .filter((o) => o.deliveryStatus !== 'Delivered')
          .filter((o) =>
            data.orderItems.some(
              (i) => i.orderId === o.id && normalizeProductName(i.productName) === prodName
            )
          )
          .map((o) => o.id)
      );

      return {
        productName: prodName,
        totalRequiredKg,
        totalPacks,
        packs250g,
        packs500g,
        packs1kg,
        isReady,
        preparedKg,
        remainingKg,
        ordersWaitingCount: ordersWaiting.size,
        lastUpdated: avail?.lastUpdated || new Date().toISOString(),
        notes: avail?.notes,
      };
    });

    return {
      totalOrders,
      totalRevenue,
      totalCollected,
      totalOutstanding,
      totalKgSold,
      averageOrderValue,
      rawMaterialSpend,
      totalExpenses,
      netProfit,
      marginPercent,
      pendingDeliveries,
      productionPlan,
      salesByProduct,
      salesByBlock,
      productAvailability: currentAvailability,
      orderReadinessList,
      fullyReadyOrders,
      partiallyReadyOrders,
      notReadyOrders,
      readyToDispatchRevenue,
      productsYetToBePreparedCount,
      kitchenProductionSummary,
    };
  }, [data]);

  // CRUD: Create Order
  const createOrder = (
    orderInput: Omit<ManagedOrder, 'id'>,
    itemsInput: Omit<ManagedOrderItem, 'id' | 'orderId'>[]
  ): ManagedOrder => {
    // Generate new Order ID (e.g. O015)
    const existingNums = data.orders
      .map((o) => {
        const match = o.id.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    const nextNum = existingNums.length > 0 ? Math.max(...existingNums) + 1 : 1;
    const newOrderId = `O${nextNum.toString().padStart(3, '0')}`;

    // Customer match or create
    let customerId = orderInput.customerId;
    const existingCustomer = data.customers.find(
      (c) =>
        (orderInput.phone && c.phone && c.phone === orderInput.phone) ||
        (orderInput.customerName && c.name.toLowerCase() === orderInput.customerName.toLowerCase())
    );

    let updatedCustomers = [...data.customers];

    if (existingCustomer) {
      customerId = existingCustomer.id;
      updatedCustomers = updatedCustomers.map((c) =>
        c.id === existingCustomer.id
          ? {
              ...c,
              totalOrders: c.totalOrders + 1,
              totalSpend: c.totalSpend + orderInput.totalAmount,
              lastDeliveryDate: orderInput.deliveryDate || c.lastDeliveryDate,
              tier: c.totalSpend + orderInput.totalAmount > 2500 ? 'Gold' : c.tier,
            }
          : c
      );
    } else {
      const custNums = data.customers
        .map((c) => {
          const match = c.id.match(/\d+/);
          return match ? parseInt(match[0], 10) : 0;
        })
        .filter((n) => !isNaN(n));
      const nextCustNum = custNums.length > 0 ? Math.max(...custNums) + 1 : 1;
      customerId = `C${nextCustNum.toString().padStart(3, '0')}`;

      const newCustomer: ManagedCustomer = {
        id: customerId,
        name: orderInput.customerName,
        phone: orderInput.phone,
        block: '',
        floor: '',
        flat: '',
        deliveryAddress: orderInput.deliveryAddress,
        totalOrders: 1,
        totalSpend: orderInput.totalAmount,
        lastDeliveryDate: orderInput.deliveryDate,
        tier: orderInput.totalAmount > 2500 ? 'Gold' : 'Regular',
        notes: `Created via ${orderInput.channel || 'Order'}`,
      };
      updatedCustomers.push(newCustomer);
    }

    const newOrder: ManagedOrder = {
      ...orderInput,
      id: newOrderId,
      customerId,
      itemsCount: itemsInput.length || orderInput.itemsCount || 1,
    };

    // Generate Line Items
    const lineItemNums = data.orderItems
      .map((li) => {
        const match = li.id.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    let nextLineNum = lineItemNums.length > 0 ? Math.max(...lineItemNums) + 1 : 1;

    const newItems: ManagedOrderItem[] = itemsInput.map((it) => {
      const item: ManagedOrderItem = {
        id: `L${nextLineNum.toString().padStart(3, '0')}`,
        orderId: newOrderId,
        productName: it.productName,
        packSize: it.packSize,
        packCount: it.packCount,
        totalKg: it.totalKg || Math.round(it.packSize * it.packCount * 100) / 100,
        pricePerPack: it.pricePerPack,
        amount: it.amount || it.pricePerPack * it.packCount,
        deliveryDate: it.deliveryDate || orderInput.deliveryDate,
      };
      nextLineNum++;
      return item;
    });

    setData((prev) => ({
      ...prev,
      orders: [newOrder, ...prev.orders],
      orderItems: [...newItems, ...prev.orderItems],
      customers: updatedCustomers,
      lastUpdated: new Date().toISOString(),
    }));

    return newOrder;
  };

  // CRUD: Update Order
  const updateOrder = (orderId: string, updates: Partial<ManagedOrder>) => {
    setData((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === orderId ? { ...o, ...updates } : o)),
      lastUpdated: new Date().toISOString(),
    }));
  };

  // CRUD: Delete Order
  const deleteOrder = (orderId: string) => {
    setData((prev) => ({
      ...prev,
      orders: prev.orders.filter((o) => o.id !== orderId),
      orderItems: prev.orderItems.filter((i) => i.orderId !== orderId),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const updateOrderStatus = (
    orderId: string,
    deliveryStatus?: ManagedOrder['deliveryStatus'],
    paymentStatus?: ManagedOrder['paymentStatus']
  ) => {
    setData((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => {
        if (o.id !== orderId) return o;
        const updated = { ...o };
        if (deliveryStatus) updated.deliveryStatus = deliveryStatus;
        if (paymentStatus) {
          updated.paymentStatus = paymentStatus;
          if (paymentStatus === 'Paid') {
            updated.amountPaid = updated.totalAmount;
            updated.balance = 0;
          } else if (paymentStatus === 'Pending') {
            updated.amountPaid = 0;
            updated.balance = updated.totalAmount;
          }
        }
        return updated;
      }),
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Order Items CRUD
  const createOrderItem = (item: Omit<ManagedOrderItem, 'id'>) => {
    const lineItemNums = data.orderItems
      .map((li) => {
        const match = li.id.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    const nextLineNum = lineItemNums.length > 0 ? Math.max(...lineItemNums) + 1 : 1;
    const newItem: ManagedOrderItem = {
      ...item,
      id: `L${nextLineNum.toString().padStart(3, '0')}`,
    };
    setData((prev) => ({
      ...prev,
      orderItems: [newItem, ...prev.orderItems],
      lastUpdated: new Date().toISOString(),
    }));
  };

  const updateOrderItem = (itemId: string, updates: Partial<ManagedOrderItem>) => {
    setData((prev) => ({
      ...prev,
      orderItems: prev.orderItems.map((i) => (i.id === itemId ? { ...i, ...updates } : i)),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const deleteOrderItem = (itemId: string) => {
    setData((prev) => ({
      ...prev,
      orderItems: prev.orderItems.filter((i) => i.id !== itemId),
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Customers CRUD
  const createCustomer = (customer: Omit<ManagedCustomer, 'id'>): ManagedCustomer => {
    const custNums = data.customers
      .map((c) => {
        const match = c.id.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    const nextCustNum = custNums.length > 0 ? Math.max(...custNums) + 1 : 1;
    const newCust: ManagedCustomer = {
      ...customer,
      id: `C${nextCustNum.toString().padStart(3, '0')}`,
    };
    setData((prev) => ({
      ...prev,
      customers: [newCust, ...prev.customers],
      lastUpdated: new Date().toISOString(),
    }));
    return newCust;
  };

  const updateCustomer = (customerId: string, updates: Partial<ManagedCustomer>) => {
    setData((prev) => ({
      ...prev,
      customers: prev.customers.map((c) => (c.id === customerId ? { ...c, ...updates } : c)),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const deleteCustomer = (customerId: string) => {
    setData((prev) => ({
      ...prev,
      customers: prev.customers.filter((c) => c.id !== customerId),
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Products CRUD
  const createProduct = (product: Omit<ManagedProduct, 'id'>): ManagedProduct => {
    const prodNums = data.products
      .map((p) => {
        const match = p.id.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    const nextProdNum = prodNums.length > 0 ? Math.max(...prodNums) + 1 : 1;
    const newProd: ManagedProduct = {
      ...product,
      id: `P${nextProdNum.toString().padStart(2, '0')}`,
    };
    setData((prev) => ({
      ...prev,
      products: [...prev.products, newProd],
      lastUpdated: new Date().toISOString(),
    }));
    return newProd;
  };

  const updateProduct = (productId: string, updates: Partial<ManagedProduct>) => {
    setData((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === productId ? { ...p, ...updates } : p)),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const deleteProduct = (productId: string) => {
    setData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== productId),
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Raw Materials CRUD
  const createRawMaterial = (material: Omit<ManagedRawMaterial, 'id'>) => {
    const rmNums = data.rawMaterials
      .map((r) => {
        const match = r.id.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    const nextRmNum = rmNums.length > 0 ? Math.max(...rmNums) + 1 : 1;
    const newRm: ManagedRawMaterial = {
      ...material,
      id: `RM${nextRmNum.toString().padStart(3, '0')}`,
    };
    setData((prev) => ({
      ...prev,
      rawMaterials: [newRm, ...prev.rawMaterials],
      lastUpdated: new Date().toISOString(),
    }));
  };

  const updateRawMaterial = (materialId: string, updates: Partial<ManagedRawMaterial>) => {
    setData((prev) => ({
      ...prev,
      rawMaterials: prev.rawMaterials.map((r) => (r.id === materialId ? { ...r, ...updates } : r)),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const deleteRawMaterial = (materialId: string) => {
    setData((prev) => ({
      ...prev,
      rawMaterials: prev.rawMaterials.filter((r) => r.id !== materialId),
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Expenses CRUD
  const createExpense = (expense: Omit<ManagedExpense, 'id'>) => {
    const expNums = data.expenses
      .map((e) => {
        const match = e.id.match(/\d+/);
        return match ? parseInt(match[0], 10) : 0;
      })
      .filter((n) => !isNaN(n));
    const nextExpNum = expNums.length > 0 ? Math.max(...expNums) + 1 : 1;
    const newExp: ManagedExpense = {
      ...expense,
      id: `EXP${nextExpNum.toString().padStart(3, '0')}`,
    };
    setData((prev) => ({
      ...prev,
      expenses: [newExp, ...prev.expenses],
      lastUpdated: new Date().toISOString(),
    }));
  };

  const updateExpense = (expenseId: string, updates: Partial<ManagedExpense>) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.map((e) => (e.id === expenseId ? { ...e, ...updates } : e)),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const deleteExpense = (expenseId: string) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== expenseId),
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Product Availability & Dispatch Actions
  const updateProductAvailability = (
    productName: string,
    isReady: boolean,
    availableQtyKg?: number,
    notes?: string
  ) => {
    const norm = normalizeProductName(productName);
    setData((prev) => {
      const current = prev.productAvailability || initialProductAvailability;
      const existing = current[norm] || {
        productName: norm,
        isReady: false,
        availableQtyKg: 0,
        lastUpdated: new Date().toISOString(),
      };

      const updatedMap = {
        ...current,
        [norm]: {
          ...existing,
          productName: norm,
          isReady,
          availableQtyKg: availableQtyKg !== undefined ? availableQtyKg : (isReady ? existing.availableQtyKg || 2.5 : 0),
          lastUpdated: new Date().toISOString(),
          notes: notes !== undefined ? notes : existing.notes,
        },
      };

      return {
        ...prev,
        productAvailability: updatedMap,
        lastUpdated: new Date().toISOString(),
      };
    });
  };

  const markOrderDispatched = (
    orderId: string,
    isPartial: boolean = false,
    managerNotes?: string
  ) => {
    setData((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => {
        if (o.id !== orderId) return o;
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return {
          ...o,
          deliveryStatus: 'Out for Delivery',
          notes: isPartial
            ? `${o.notes ? o.notes + ' • ' : ''}[PARTIAL DISPATCH APPROVED by Manager at ${timeStr}]: ${managerNotes || 'Partial items dispatched with customer consent'}`
            : `${o.notes ? o.notes + ' • ' : ''}[FULL DISPATCH VERIFIED at ${timeStr}]`,
        };
      }),
      lastUpdated: new Date().toISOString(),
    }));
  };

  // Utility: Reset
  const resetToExcelData = () => {
    setData({
      ...initialBusinessData,
      productAvailability: initialProductAvailability,
      lastUpdated: new Date().toISOString(),
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  // Utility: Export JSON
  const exportDataToJson = () => {
    return JSON.stringify(data, null, 2);
  };

  // Utility: Export Orders CSV
  const exportOrdersToCsv = () => {
    const headers = [
      'Order ID',
      'Customer ID',
      'Customer Name',
      'Phone',
      'Delivery Address',
      'Order Date',
      'Delivery Date',
      'Channel',
      'Total Kg',
      'Order Total (₹)',
      'Amount Paid (₹)',
      'Balance (₹)',
      'Payment Status',
      'Delivery Status',
      'Notes',
    ];
    const rows = data.orders.map((o) => [
      `"${o.id}"`,
      `"${o.customerId}"`,
      `"${(o.customerName || '').replace(/"/g, '""')}"`,
      `"${o.phone}"`,
      `"${(o.deliveryAddress || '').replace(/"/g, '""')}"`,
      `"${o.orderDate}"`,
      `"${o.deliveryDate}"`,
      `"${o.channel}"`,
      o.totalKg,
      o.totalAmount,
      o.amountPaid,
      o.balance,
      `"${o.paymentStatus}"`,
      `"${o.deliveryStatus}"`,
      `"${(o.notes || '').replace(/"/g, '""')}"`,
    ]);

    return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  };

  return (
    <BusinessContext.Provider
      value={{
        orders: data.orders,
        orderItems: data.orderItems,
        customers: data.customers,
        products: data.products,
        rawMaterials: data.rawMaterials,
        expenses: data.expenses,
        ...metrics,
        createOrder,
        updateOrder,
        deleteOrder,
        updateOrderStatus,
        createOrderItem,
        updateOrderItem,
        deleteOrderItem,
        createCustomer,
        updateCustomer,
        deleteCustomer,
        createProduct,
        updateProduct,
        deleteProduct,
        createRawMaterial,
        updateRawMaterial,
        deleteRawMaterial,
        createExpense,
        updateExpense,
        deleteExpense,
        updateProductAvailability,
        markOrderDispatched,
        resetToExcelData,
        exportDataToJson,
        exportOrdersToCsv,
      }}
    >
      {children}
    </BusinessContext.Provider>
  );
};

export const useBusiness = () => {
  const context = useContext(BusinessContext);
  if (!context) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return context;
};

