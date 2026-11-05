-- =========================================================================
-- NAIVEDHYAM SWEETS & SAVOURIES - RELATIONAL DATABASE SCHEMA (SQL)
-- Compatible with PostgreSQL, SQLite, and MySQL
-- =========================================================================

-- 1. Customers Table (Normalized Customer CRM)
CREATE TABLE IF NOT EXISTS customers (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(32) NOT NULL,
    email VARCHAR(255),
    flat_no VARCHAR(100),
    block VARCHAR(100),
    community VARCHAR(255) DEFAULT 'Navins Hillview',
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_customers_phone ON customers(phone);
CREATE INDEX IF NOT EXISTS idx_customers_block ON customers(block);

-- 2. Products Catalog Table
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(64) NOT NULL, -- 'Sweets' or 'Savouries'
    price_per_kg DECIMAL(10, 2) NOT NULL,
    cost_per_kg DECIMAL(10, 2) NOT NULL,
    default_pack_size DECIMAL(5, 2) DEFAULT 0.5,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Product Availability (Daily Kitchen Batch Readiness)
CREATE TABLE IF NOT EXISTS product_availability (
    id VARCHAR(64) PRIMARY KEY,
    delivery_date DATE NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    is_ready BOOLEAN NOT NULL DEFAULT FALSE,
    available_quantity DECIMAL(10, 2) DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    UNIQUE(delivery_date, product_name)
);

CREATE INDEX IF NOT EXISTS idx_prod_avail_date ON product_availability(delivery_date);

-- 4. Orders Table (Master Order Record)
CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(64) PRIMARY KEY,
    customer_id VARCHAR(64) NOT NULL REFERENCES customers(id) ON DELETE RESTRICT,
    customer_name VARCHAR(255) NOT NULL,
    phone VARCHAR(32) NOT NULL,
    delivery_address TEXT,
    flat_no VARCHAR(100),
    order_date DATE NOT NULL,
    delivery_date DATE NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    paid_amount DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    balance DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    payment_status VARCHAR(32) NOT NULL DEFAULT 'Unpaid', -- 'Paid', 'Partial', 'Unpaid'
    payment_method VARCHAR(64) DEFAULT 'COD',            -- 'UPI', 'Cash', 'Bank Transfer', 'Razorpay'
    razorpay_payment_id VARCHAR(128),
    delivery_status VARCHAR(64) NOT NULL DEFAULT 'Pending', -- 'Pending', 'Out for Delivery', 'Delivered', 'Cancelled'
    is_partial_delivery BOOLEAN NOT NULL DEFAULT FALSE,
    dispatch_timestamp TIMESTAMP,
    partial_approval_note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_orders_customer ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_delivery_date ON orders(delivery_date);
CREATE INDEX IF NOT EXISTS idx_orders_delivery_status ON orders(delivery_status);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status ON orders(payment_status);

-- 5. Order Items Table (Detailed Order Line Items)
CREATE TABLE IF NOT EXISTS order_items (
    id VARCHAR(64) PRIMARY KEY,
    order_id VARCHAR(64) NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_name VARCHAR(255) NOT NULL,
    pack_size DECIMAL(5, 2) NOT NULL,      -- in kg e.g. 0.25, 0.50, 1.00
    pack_count INTEGER NOT NULL DEFAULT 1,
    total_kg DECIMAL(8, 2) NOT NULL,        -- pack_size * pack_count
    price_per_pack DECIMAL(10, 2) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,         -- pack_count * price_per_pack
    delivery_date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_prod_name ON order_items(product_name);

-- 6. Expenses Table
CREATE TABLE IF NOT EXISTS expenses (
    id VARCHAR(64) PRIMARY KEY,
    expense_type VARCHAR(128) NOT NULL,
    description TEXT NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    category VARCHAR(64) NOT NULL, -- 'Raw Materials', 'Labour', 'Packaging', 'Transport', 'Utilities'
    payment_mode VARCHAR(64) NOT NULL DEFAULT 'Cash',
    paid_to VARCHAR(255),
    receipt_no VARCHAR(128),
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Raw Materials Table
CREATE TABLE IF NOT EXISTS raw_materials (
    id VARCHAR(64) PRIMARY KEY,
    material_name VARCHAR(255) NOT NULL,
    category VARCHAR(64) NOT NULL,
    current_stock DECIMAL(10, 2) NOT NULL DEFAULT 0,
    unit VARCHAR(32) NOT NULL DEFAULT 'kg',
    unit_cost DECIMAL(10, 2) NOT NULL,
    minimum_threshold DECIMAL(10, 2) NOT NULL DEFAULT 5,
    supplier_name VARCHAR(255),
    supplier_contact VARCHAR(32),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

