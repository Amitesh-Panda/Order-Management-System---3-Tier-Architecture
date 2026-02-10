-- Database Tier: PostgreSQL Schema for Order Placement System
-- This tier is responsible for data persistence only

-- Create database (run this separately as postgres superuser)
-- CREATE DATABASE order_placement_db;

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    order_id SERIAL PRIMARY KEY,
    customer_name VARCHAR(100) NOT NULL,
    customer_email VARCHAR(100) NOT NULL,
    product_name VARCHAR(200) NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(10, 2) NOT NULL CHECK (unit_price > 0),
    total_amount DECIMAL(10, 2) NOT NULL,
    order_status VARCHAR(50) DEFAULT 'PENDING',
    order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    delivery_address TEXT NOT NULL,
    phone_number VARCHAR(20)
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_order_status ON orders(order_status);
CREATE INDEX IF NOT EXISTS idx_order_date ON orders(order_date);
CREATE INDEX IF NOT EXISTS idx_customer_email ON orders(customer_email);

-- Sample data for testing
INSERT INTO orders (customer_name, customer_email, product_name, quantity, unit_price, total_amount, delivery_address, phone_number)
VALUES 
    ('John Doe', 'john@example.com', 'Laptop', 1, 50000.00, 50000.00, '123 Main St, City', '9876543210'),
    ('Jane Smith', 'jane@example.com', 'Mouse', 2, 500.00, 1000.00, '456 Oak Ave, Town', '9876543211');

-- Made with Bob
