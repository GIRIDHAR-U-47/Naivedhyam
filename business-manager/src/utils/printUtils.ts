import { ManagedOrder, ManagedOrderItem } from '../data/initialBusinessData';
import { brandConfig } from '../config/brand';

/**
 * Universal Fail-Safe Print Engine for Windows, Chrome, Edge, and Mac.
 * Opens an isolated print window with zero layout locks, ensuring Windows Print to PDF
 * and physical printers render cleanly without "We can't open this file" errors.
 */

const PRINT_CSS = `
  @page {
    size: A4 portrait;
    margin: 12mm 10mm;
  }
  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  body {
    margin: 0;
    padding: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    color: #262626;
    background: #ffffff;
    font-size: 12px;
    line-height: 1.4;
  }
  .page {
    width: 100%;
    max-width: 800px;
    margin: 0 auto 30px auto;
    padding: 24px;
    background: #ffffff;
    border: 2px solid #350505;
    border-radius: 8px;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .page-break {
    page-break-after: always;
    break-after: page;
  }
  .top-bar {
    height: 6px;
    background: linear-gradient(90deg, #350505, #D9A441, #350505);
    border-radius: 4px;
    margin-bottom: 16px;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 2px solid #D9A441;
    padding-bottom: 14px;
    margin-bottom: 16px;
  }
  .brand-left {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .brand-logo {
    width: 65px;
    height: 65px;
    border-radius: 50%;
    border: 2px solid #D9A441;
    object-contain: contain;
    background: #ffffff;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }
  .brand-title {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 24px;
    font-weight: 900;
    color: #350505;
    letter-spacing: 1px;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .badge {
    display: inline-block;
    font-size: 9px;
    text-transform: uppercase;
    font-weight: bold;
    letter-spacing: 1px;
    padding: 2px 6px;
    background: #350505;
    color: #F2C45E;
    border-radius: 4px;
  }
  .tagline {
    font-family: Georgia, serif;
    font-style: italic;
    font-size: 12px;
    font-weight: bold;
    color: #7A1D1D;
    margin: 2px 0 4px 0;
  }
  .brand-sub {
    font-size: 10px;
    color: #555555;
    margin: 0;
  }
  .order-meta-box {
    text-align: right;
    background: #FAF7F0;
    border: 1px solid #E2D7C5;
    padding: 10px 14px;
    border-radius: 8px;
  }
  .order-id-label {
    font-size: 9px;
    text-transform: uppercase;
    color: #777;
    font-weight: bold;
  }
  .order-id-val {
    font-family: monospace;
    font-size: 20px;
    font-weight: 900;
    color: #350505;
    margin: 2px 0;
  }
  .meta-date {
    font-size: 11px;
    color: #444;
  }
  .customer-card {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    background: #FDFBF7;
    border: 1px solid #E6DBCB;
    border-radius: 8px;
    padding: 12px 14px;
    margin-bottom: 16px;
  }
  .card-label {
    font-size: 9px;
    text-transform: uppercase;
    color: #888888;
    font-weight: bold;
    margin-bottom: 4px;
  }
  .cust-name {
    font-family: Georgia, serif;
    font-size: 14px;
    font-weight: bold;
    color: #111111;
  }
  .cust-phone {
    font-family: monospace;
    font-size: 11px;
    color: #444444;
    margin-top: 2px;
  }
  .delivery-dest {
    font-size: 12px;
    font-weight: 600;
    color: #222222;
    line-height: 1.3;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 16px;
  }
  th {
    background: #FAF7F0;
    color: #350505;
    font-weight: bold;
    text-align: left;
    padding: 8px 10px;
    border-top: 1px solid #E2D7C5;
    border-bottom: 1px solid #E2D7C5;
    font-size: 11px;
  }
  td {
    padding: 7px 10px;
    border-bottom: 1px solid #EFEAE0;
    font-size: 11px;
  }
  .text-center { text-align: center; }
  .text-right { text-align: right; }
  .font-mono { font-family: monospace; }
  .font-bold { font-weight: bold; }
  .summary-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    align-items: center;
    margin-bottom: 16px;
  }
  .stamp-box {
    padding: 12px;
    border: 2px dashed #999;
    border-radius: 8px;
    background: #ffffff;
  }
  .stamp-paid {
    border-color: #059669;
    background: #ECFDF5;
    color: #065F46;
  }
  .stamp-cod {
    border-color: #D97706;
    background: #FFFBEB;
    color: #92400E;
  }
  .stamp-title {
    font-family: Georgia, serif;
    font-size: 13px;
    font-weight: 900;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }
  .stamp-desc {
    font-size: 11px;
    font-weight: bold;
    margin-top: 2px;
  }
  .totals-box {
    background: #FAF7F0;
    border: 1px solid #E2D7C5;
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 11px;
  }
  .totals-line {
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
    color: #444;
  }
  .total-highlight {
    border-top: 1px solid #D9A441;
    padding-top: 4px;
    margin-top: 4px;
    font-size: 13px;
    font-weight: 900;
    color: #350505;
  }
  .balance-line {
    border-top: 1px solid #D9A441;
    padding-top: 4px;
    margin-top: 4px;
    font-size: 12px;
    font-weight: 900;
    color: #B91C1C;
  }
  .footer-seal {
    border-top: 1px solid #E2D7C5;
    padding-top: 12px;
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    color: #666666;
  }
  .sign-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    margin-top: 18px;
    padding-top: 8px;
  }
  .sign-line {
    border-top: 1px solid #CCCCCC;
    text-align: center;
    font-size: 10px;
    color: #666666;
    padding-top: 4px;
  }
  @media print {
    .no-print { display: none !important; }
    body { background: #ffffff !important; }
    .page { border: none !important; margin: 0 !important; padding: 10px !important; }
  }
`;

export function openPrintWindow(title: string, bodyContent: string) {
  const printWin = window.open('', '_blank', 'width=880,height=950');
  
  if (!printWin) {
    // If popups are strictly blocked, fallback to in-page print
    window.print();
    return;
  }

  printWin.document.open();
  printWin.document.write(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${title}</title>
      <style>${PRINT_CSS}</style>
    </head>
    <body>
      <div class="no-print" style="position: sticky; top: 0; background: #350505; color: #FFFDF9; padding: 10px 16px; display: flex; justify-content: space-between; align-items: center; z-index: 9999; box-shadow: 0 2px 8px rgba(0,0,0,0.2);">
        <div style="font-family: Georgia, serif; font-weight: bold; font-size: 13px;">
          🪔 Naivedhyam Print Preview: ${title}
        </div>
        <div>
          <button onclick="window.print()" style="background: #D9A441; color: #350505; border: none; font-weight: bold; font-size: 12px; padding: 6px 14px; border-radius: 6px; cursor: pointer; margin-right: 8px;">
            🖨️ Print Document
          </button>
          <button onclick="window.close()" style="background: rgba(255,255,255,0.15); color: #fff; border: none; font-size: 12px; padding: 6px 12px; border-radius: 6px; cursor: pointer;">
            Close
          </button>
        </div>
      </div>

      <div style="padding: 16px 0;">
        ${bodyContent}
      </div>

      <script>
        window.addEventListener('DOMContentLoaded', function() {
          setTimeout(function() {
            window.focus();
            window.print();
          }, 300);
        });
      </script>
    </body>
    </html>
  `);
  printWin.document.close();
}

/**
 * Builds HTML for a single order slip
 */
export function buildOrderSlipHtml(order: ManagedOrder, items: ManagedOrderItem[]): string {
  const isPaid = order.paymentStatus === 'Paid';
  const totalKg = items.reduce((sum, it) => sum + (it.totalKg || (it.packSize * it.packCount)), 0);

  const itemsRows = items.map((it, idx) => `
    <tr>
      <td class="text-center font-mono" style="color: #888;">${idx + 1}</td>
      <td class="font-bold" style="color: #111;">${it.productName}</td>
      <td class="text-center" style="color: #555;">${it.packSize >= 1 ? `${it.packSize} kg` : `${it.packSize * 1000} g`}</td>
      <td class="text-center font-bold font-mono">${it.packCount}</td>
      <td class="text-center font-mono">${(it.totalKg || (it.packSize * it.packCount)).toFixed(2)} kg</td>
      <td class="text-right font-mono" style="color: #555;">₹${it.pricePerPack}</td>
      <td class="text-right font-bold font-mono" style="color: #350505;">₹${it.amount}</td>
    </tr>
  `).join('');

  return `
    <div class="page">
      <div class="top-bar"></div>

      <div class="header">
        <div class="brand-left">
          <img src="/assets/logo.png" alt="Naivedhyam Logo" class="brand-logo" onerror="this.src='/assets/logo1.png';" />
          <div>
            <h1 class="brand-title">
              NAIVEDHYAM
              <span class="badge">Official Bill</span>
            </h1>
            <div class="tagline">${brandConfig.tagline || 'Beyond Taste, A Tradition'}</div>
            <p class="brand-sub">Handcrafted Sweets & Savouries • Thiruvidaimaruthur & Chennai</p>
            <p class="brand-sub" style="font-family: monospace;">Phone / WhatsApp: ${brandConfig.displayPhone}</p>
          </div>
        </div>

        <div class="order-meta-box">
          <div class="order-id-label">Order Reference</div>
          <div class="order-id-val">#${order.id}</div>
          <div class="meta-date">Date: <strong>${order.orderDate || '05-Nov-2026'}</strong></div>
          <div class="meta-date">Delivery Batch: <strong style="color: #350505;">${order.deliveryDate || '05-Nov-2026'}</strong></div>
        </div>
      </div>

      <div class="customer-card">
        <div>
          <div class="card-label">Customer Information</div>
          <div class="cust-name">${order.customerName}</div>
          ${order.phone ? `<div class="cust-phone">📞 ${order.phone}</div>` : ''}
          <div style="font-size: 11px; color: #666; margin-top: 2px;">Channel: <strong>${order.channel || 'Direct Order'}</strong></div>
        </div>
        <div>
          <div class="card-label">Delivery Destination</div>
          <div class="delivery-dest">📍 ${order.deliveryAddress || 'Direct Store Pickup'}</div>
          <div style="font-size: 11px; color: #065F46; font-weight: bold; margin-top: 3px;">
            Status: ${order.deliveryStatus || 'Pending'}
          </div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th class="text-center" style="width: 35px;">#</th>
            <th>Product Name</th>
            <th class="text-center">Pack Size</th>
            <th class="text-center">Packs</th>
            <th class="text-center">Net Wt</th>
            <th class="text-right">Price</th>
            <th class="text-right">Total</th>
          </tr>
        </thead>
        <tbody>
          ${itemsRows}
        </tbody>
      </table>

      <div class="summary-row">
        <div class="stamp-box ${isPaid ? 'stamp-paid' : 'stamp-cod'}">
          ${isPaid ? `
            <div class="stamp-title">✓ PAID IN FULL</div>
            <div class="stamp-desc">Payment Verified via ${order.paymentMethod || 'Online UPI'}. Do not collect cash.</div>
          ` : `
            <div class="stamp-title">⚠️ CASH ON DELIVERY (COD)</div>
            <div class="stamp-desc" style="color: #B91C1C; font-size: 13px;">COLLECT ₹${order.balance} ON HANDOVER</div>
          `}
        </div>

        <div class="totals-box">
          <div class="totals-line">
            <span>Total Net Weight:</span>
            <span class="font-bold font-mono">${totalKg.toFixed(2)} kg</span>
          </div>
          <div class="totals-line">
            <span>Total Items:</span>
            <span class="font-bold font-mono">${items.length} Products</span>
          </div>
          <div class="totals-line total-highlight">
            <span>Total Order Amount:</span>
            <span class="font-mono">₹${order.totalAmount}</span>
          </div>
          <div class="totals-line">
            <span>Amount Paid:</span>
            <span class="font-mono" style="color: #065F46;">₹${order.amountPaid}</span>
          </div>
          ${order.balance > 0 ? `
            <div class="totals-line balance-line">
              <span>Balance Due on Delivery:</span>
              <span class="font-mono">₹${order.balance}</span>
            </div>
          ` : `
            <div class="totals-line" style="color: #065F46; font-weight: bold;">
              <span>Balance:</span>
              <span>Nil (Paid in Full)</span>
            </div>
          `}
        </div>
      </div>

      <div class="footer-seal">
        <span style="font-family: Georgia, serif; font-style: italic;">
          🪔 Pure Ghee & Traditional Recipes • Handcrafted for Freshness
        </span>
        <span>
          Customer Care: ${brandConfig.displayPhone}
        </span>
      </div>

      <div class="sign-grid">
        <div class="sign-line">Packed & Quality Checked By</div>
        <div class="sign-line">Customer Receiver Signature / Stamp</div>
      </div>
    </div>
  `;
}

/**
 * Builds HTML for the Batch Out for Delivery Run Manifest + All Customer Bills
 */
export function buildBatchDeliveryRunHtml(orders: ManagedOrder[], allItems: ManagedOrderItem[]): string {
  const totalAmount = orders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const totalBalance = orders.reduce((sum, o) => sum + (Number(o.balance) || 0), 0);
  const totalPaid = orders.reduce((sum, o) => sum + (Number(o.amountPaid) || 0), 0);

  const totalKg = orders.reduce((sum, o) => {
    const oItems = allItems.filter((it) => it.orderId === o.id);
    return sum + oItems.reduce((iSum, it) => iSum + (it.totalKg || (it.packSize * it.packCount)), 0);
  }, 0);

  // Manifest table rows
  const manifestRows = orders.map((o, idx) => {
    const oItems = allItems.filter((it) => it.orderId === o.id);
    const oKg = oItems.reduce((iSum, it) => iSum + (it.totalKg || (it.packSize * it.packCount)), 0);
    const isCod = Number(o.balance) > 0;

    return `
      <tr>
        <td class="text-center font-mono" style="color: #888;">${idx + 1}</td>
        <td class="font-mono font-bold" style="color: #350505;">${o.id}</td>
        <td>
          <div class="font-bold">${o.customerName}</div>
          ${o.phone ? `<div style="font-size: 10px; color: #555; font-family: monospace;">${o.phone}</div>` : ''}
        </td>
        <td style="font-size: 10.5px; color: #333;">${o.deliveryAddress || 'Direct Store Pickup'}</td>
        <td class="text-center font-mono font-bold">${oKg.toFixed(2)}</td>
        <td class="text-right font-mono font-bold">
          ${isCod ? `<span style="color: #B91C1C; font-weight: 900;">₹${o.balance}</span>` : `<span style="color: #065F46; font-size: 10px;">✓ PAID</span>`}
        </td>
        <td class="text-center" style="width: 90px;">
          <div style="border-bottom: 1px dashed #bbb; height: 16px;"></div>
        </td>
      </tr>
    `;
  }).join('');

  // 1. Manifest Sheet
  const manifestSheet = `
    <div class="page page-break">
      <div class="top-bar"></div>

      <div class="header">
        <div class="brand-left">
          <img src="/assets/logo.png" alt="Naivedhyam Logo" class="brand-logo" onerror="this.src='/assets/logo1.png';" />
          <div>
            <h1 class="brand-title">
              NAIVEDHYAM DISPATCH MANIFEST
            </h1>
            <div class="tagline">Delivery Agent Run & Cash Collection Sheet</div>
            <p class="brand-sub">Batch: <strong>${orders[0]?.deliveryDate || '05-Nov-2026'}</strong> • Deliveries: <strong>${orders.length} Orders</strong></p>
          </div>
        </div>

        <div class="order-meta-box">
          <div class="order-id-label">Total COD to Collect</div>
          <div class="order-id-val" style="color: #B91C1C;">₹${totalBalance}</div>
          <div class="meta-date">Total Weight: <strong>${totalKg.toFixed(2)} kg</strong></div>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 16px; text-align: center;">
        <div style="background: #FDFBF7; border: 1px solid #E6DBCB; border-radius: 8px; padding: 8px;">
          <div class="card-label">Deliveries</div>
          <div style="font-weight: bold; font-size: 14px; color: #350505;">${orders.length} Stops</div>
        </div>
        <div style="background: #FDFBF7; border: 1px solid #E6DBCB; border-radius: 8px; padding: 8px;">
          <div class="card-label">Net Weight</div>
          <div style="font-weight: bold; font-size: 14px; color: #350505; font-family: monospace;">${totalKg.toFixed(2)} kg</div>
        </div>
        <div style="background: #FDFBF7; border: 1px solid #E6DBCB; border-radius: 8px; padding: 8px;">
          <div class="card-label">Total Revenue</div>
          <div style="font-weight: bold; font-size: 14px; color: #350505; font-family: monospace;">₹${totalAmount}</div>
        </div>
        <div style="background: #FDFBF7; border: 1px solid #E6DBCB; border-radius: 8px; padding: 8px;">
          <div class="card-label">Prepaid Online</div>
          <div style="font-weight: bold; font-size: 14px; color: #065F46; font-family: monospace;">₹${totalPaid}</div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th class="text-center" style="width: 30px;">#</th>
            <th>Order ID</th>
            <th>Customer & Contact</th>
            <th>Delivery Flat / Address</th>
            <th class="text-center">Wt (kg)</th>
            <th class="text-right">Collect Cash</th>
            <th class="text-center">Signature</th>
          </tr>
        </thead>
        <tbody>
          ${manifestRows}
        </tbody>
      </table>

      <div class="sign-grid" style="margin-top: 24px;">
        <div class="sign-line">Kitchen Dispatch Supervisor Signature</div>
        <div class="sign-line">Delivery Driver / Agent Handover Signature</div>
      </div>
    </div>
  `;

  // 2. Individual customer bills
  const customerBills = orders.map((o, idx) => {
    const oItems = allItems.filter((it) => it.orderId === o.id);
    const slipHtml = buildOrderSlipHtml(o, oItems);
    // Add page break except for last item
    if (idx < orders.length - 1) {
      return slipHtml.replace('<div class="page">', '<div class="page page-break">');
    }
    return slipHtml;
  }).join('');

  return manifestSheet + customerBills;
}

