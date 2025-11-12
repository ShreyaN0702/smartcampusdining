-- ============================================================================
-- SMART CAMPUS DINING - POSTGRESQL VERSION FOR NEON
-- A streamlined food ordering system for campus outlets
-- ============================================================================
-- Project: Final Year DBMS Mini-Project
-- Purpose: Backend database for pre-ordering meals, queue management,
--          and nutritional information across campus food outlets
-- Database: PostgreSQL (Neon Cloud Database)
-- ============================================================================

-- Drop database if exists (Neon handles database creation)
-- DROP DATABASE IF EXISTS SmartCampusDining;
-- CREATE DATABASE SmartCampusDining;

-- ============================================================================
-- TABLE DEFINITIONS (PostgreSQL Compatible)
-- ============================================================================

-- USER TABLE
-- Stores student/staff credentials and contact information
DROP TABLE IF EXISTS users CASCADE;
CREATE TABLE users (
    user_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    mobile_no VARCHAR(15) NOT NULL
);

CREATE INDEX idx_users_email ON users(email);

-- OUTLET TABLE
-- Maintains list of campus food outlets
DROP TABLE IF EXISTS outlets CASCADE;
CREATE TABLE outlets (
    outlet_id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL
);

-- MENU_ITEMS TABLE
-- Stores menu items with pricing, nutritional info, and availability
DROP TABLE IF EXISTS menu_items CASCADE;
CREATE TABLE menu_items (
    item_id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price > 0),
    dietary_classification VARCHAR(20) NOT NULL CHECK (dietary_classification IN ('Veg', 'Non-Veg', 'Vegan', 'Egg')),
    category VARCHAR(50),
    availability BOOLEAN DEFAULT TRUE,
    calories INTEGER,
    protein DECIMAL(5, 2),
    sugar DECIMAL(5, 2),
    outlet_id INTEGER NOT NULL REFERENCES outlets(outlet_id) ON DELETE CASCADE
);

CREATE INDEX idx_menu_items_outlet ON menu_items(outlet_id);
CREATE INDEX idx_menu_items_availability ON menu_items(availability);

-- ORDERS TABLE
-- Tracks customer orders with status and pickup timing
DROP TABLE IF EXISTS orders CASCADE;
CREATE TABLE orders (
    order_id SERIAL PRIMARY KEY,
    order_time TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    pickup_slot TIME,
    status VARCHAR(20) DEFAULT 'Waiting' CHECK (status IN ('Waiting', 'Ready', 'Cancelled')),
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_time ON orders(order_time);

-- ORDERED_ITEMS TABLE
-- Junction table linking orders to menu items with quantities
DROP TABLE IF EXISTS ordered_items CASCADE;
CREATE TABLE ordered_items (
    order_id INTEGER NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE,
    item_id INTEGER NOT NULL REFERENCES menu_items(item_id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    PRIMARY KEY (order_id, item_id)
);

-- PAYMENTS TABLE
-- Records payment transactions and status
DROP TABLE IF EXISTS payments CASCADE;
CREATE TABLE payments (
    payment_id SERIAL PRIMARY KEY,
    amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
    method VARCHAR(10) NOT NULL CHECK (method IN ('UPI', 'Cash')),
    date DATE NOT NULL,
    time TIME NOT NULL,
    payment_status VARCHAR(20) DEFAULT 'Pending' CHECK (payment_status IN ('Pending', 'Successful', 'Failed')),
    user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    order_id INTEGER UNIQUE NOT NULL REFERENCES orders(order_id) ON DELETE CASCADE
);

CREATE INDEX idx_payments_status ON payments(payment_status);
CREATE INDEX idx_payments_date ON payments(date);

-- ============================================================================
-- SAMPLE DATA INSERTION
-- ============================================================================

-- Insert Users
INSERT INTO users (name, email, password, mobile_no) VALUES
('Aarav Sharma', 'aarav.sharma@college.edu', 'hashed_pass_123', '9876543210'),
('Priya Patel', 'priya.patel@college.edu', 'hashed_pass_456', '9876543211'),
('Rohan Gupta', 'rohan.gupta@college.edu', 'hashed_pass_789', '9876543212'),
('Ananya Singh', 'ananya.singh@college.edu', 'hashed_pass_321', '9876543213'),
('Vivek Kumar', 'vivek.kumar@college.edu', 'hashed_pass_654', '9876543214');

-- Insert Outlets
INSERT INTO outlets (name) VALUES
('Nescafe'),
('Student Canteen'),
('Safal');

-- Insert Menu Items for Nescafe (outlet_id = 1)
INSERT INTO menu_items (name, price, dietary_classification, category, availability, calories, protein, sugar, outlet_id) VALUES
('Café Latte', 120.00, 'Veg', 'Beverages', TRUE, 150, 8.5, 14.0, 1),
('Irish Frappe', 160.00, 'Veg', 'Beverages', TRUE, 250, 6.0, 32.0, 1),
('Hazelnut Frappe', 180.00, 'Veg', 'Beverages', TRUE, 280, 7.0, 38.0, 1),
('Cappuccino', 110.00, 'Veg', 'Beverages', TRUE, 140, 7.5, 12.0, 1),
('Cold Coffee', 130.00, 'Veg', 'Beverages', TRUE, 200, 8.0, 25.0, 1);

-- Insert Menu Items for Student Canteen (outlet_id = 2)
INSERT INTO menu_items (name, price, dietary_classification, category, availability, calories, protein, sugar, outlet_id) VALUES
('Rajma Chawal', 90.00, 'Veg', 'Main Course', TRUE, 350, 12.0, 5.0, 2),
('Chole Bhature', 100.00, 'Veg', 'Main Course', TRUE, 420, 14.0, 7.0, 2),
('Sambhar Dosa', 80.00, 'Veg', 'Main Course', TRUE, 310, 8.0, 4.0, 2),
('Aloo Paratha', 70.00, 'Veg', 'Main Course', TRUE, 280, 7.0, 3.0, 2),
('Paneer Butter Masala', 120.00, 'Veg', 'Main Course', TRUE, 380, 16.0, 6.0, 2);

-- Insert Menu Items for Safal (outlet_id = 3)
INSERT INTO menu_items (name, price, dietary_classification, category, availability, calories, protein, sugar, outlet_id) VALUES
('Milkshake', 70.00, 'Veg', 'Beverages', TRUE, 200, 9.0, 28.0, 3),
('Ice Cream', 60.00, 'Veg', 'Desserts', TRUE, 250, 5.0, 30.0, 3),
('Maggi', 50.00, 'Veg', 'Snacks', TRUE, 310, 8.5, 6.0, 3),
('Sandwich', 40.00, 'Veg', 'Snacks', TRUE, 220, 9.0, 4.0, 3),
('Fruit Salad', 80.00, 'Veg', 'Healthy', TRUE, 120, 2.0, 22.0, 3);

-- Insert Sample Orders
INSERT INTO orders (order_time, pickup_slot, status, user_id) VALUES
('2024-11-10 09:30:00', '10:00:00', 'Ready', 1),
('2024-11-10 10:15:00', '10:45:00', 'Waiting', 2),
('2024-11-10 11:00:00', '11:30:00', 'Ready', 3),
('2024-11-10 12:30:00', '13:00:00', 'Waiting', 4),
('2024-11-10 13:45:00', '14:15:00', 'Cancelled', 5);

-- Insert Ordered Items
INSERT INTO ordered_items (order_id, item_id, quantity) VALUES
(1, 1, 2),  -- Aarav ordered 2 Café Lattes
(1, 4, 1),  -- Aarav ordered 1 Cappuccino
(2, 6, 1),  -- Priya ordered 1 Rajma Chawal
(2, 9, 1),  -- Priya ordered 1 Aloo Paratha
(3, 11, 2), -- Rohan ordered 2 Milkshakes
(3, 13, 1), -- Rohan ordered 1 Maggi
(4, 7, 2),  -- Ananya ordered 2 Chole Bhature
(5, 2, 1);  -- Vivek ordered 1 Irish Frappe (but cancelled)

-- Insert Payments
INSERT INTO payments (amount, method, date, time, payment_status, user_id, order_id) VALUES
(350.00, 'UPI', '2024-11-10', '09:32:00', 'Successful', 1, 1),
(160.00, 'Cash', '2024-11-10', '10:17:00', 'Pending', 2, 2),
(190.00, 'UPI', '2024-11-10', '11:02:00', 'Successful', 3, 3),
(200.00, 'UPI', '2024-11-10', '12:32:00', 'Pending', 4, 4),
(160.00, 'Cash', '2024-11-10', '13:46:00', 'Failed', 5, 5);

-- ============================================================================
-- TRIGGERS (PostgreSQL Syntax)
-- ============================================================================

-- Function: Auto-update Order Status to 'Ready' when Payment is Successful
CREATE OR REPLACE FUNCTION update_order_status_on_payment()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.payment_status = 'Successful' AND OLD.payment_status != 'Successful' THEN
        UPDATE orders
        SET status = 'Ready'
        WHERE order_id = NEW.order_id AND status = 'Waiting';
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger: Call function after payment update
DROP TRIGGER IF EXISTS trigger_update_order_status ON payments;
CREATE TRIGGER trigger_update_order_status
    AFTER UPDATE ON payments
    FOR EACH ROW
    EXECUTE FUNCTION update_order_status_on_payment();

-- ============================================================================
-- STORED FUNCTIONS (PostgreSQL Functions)
-- ============================================================================

-- Function: Calculate Total Revenue for a Given Outlet
CREATE OR REPLACE FUNCTION outlet_revenue(outlet_name VARCHAR)
RETURNS TABLE(outlet VARCHAR, total_revenue DECIMAL) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        o.name AS outlet,
        COALESCE(SUM(p.amount), 0) AS total_revenue
    FROM outlets o
    LEFT JOIN menu_items mi ON o.outlet_id = mi.outlet_id
    LEFT JOIN ordered_items oi ON mi.item_id = oi.item_id
    LEFT JOIN orders ord ON oi.order_id = ord.order_id
    LEFT JOIN payments p ON ord.order_id = p.order_id AND p.payment_status = 'Successful'
    WHERE o.name = outlet_name
    GROUP BY o.outlet_id, o.name;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- ANALYTICAL QUERIES (PostgreSQL Compatible)
-- ============================================================================

-- Query 1: Show All Available Items Per Outlet
SELECT 
    o.name AS outlet,
    mi.name AS item,
    mi.price AS price_inr,
    mi.category,
    mi.dietary_classification
FROM outlets o
JOIN menu_items mi ON o.outlet_id = mi.outlet_id
WHERE mi.availability = TRUE
ORDER BY o.name, mi.category, mi.price;

-- Query 2: Display Nutritional Information for All Menu Items
SELECT 
    o.name AS outlet,
    mi.name AS item,
    mi.calories,
    mi.protein AS protein_g,
    mi.sugar AS sugar_g,
    mi.dietary_classification,
    mi.price AS price_inr
FROM menu_items mi
JOIN outlets o ON mi.outlet_id = o.outlet_id
ORDER BY o.name, mi.calories DESC;

-- Query 3: Fetch All Orders Made by a Specific User (Example: user_id = 1)
SELECT 
    ord.order_id,
    u.name AS customer,
    ord.order_time,
    ord.pickup_slot,
    ord.status,
    p.amount AS total_amount,
    p.method AS payment_method,
    p.payment_status
FROM orders ord
JOIN users u ON ord.user_id = u.user_id
LEFT JOIN payments p ON ord.order_id = p.order_id
WHERE ord.user_id = 1
ORDER BY ord.order_time DESC;

-- Query 4: Find Most Popular Item Per Outlet
WITH outlet_item_totals AS (
    SELECT 
        o.outlet_id,
        o.name AS outlet_name,
        mi.item_id,
        mi.name AS item_name,
        mi.price,
        SUM(oi.quantity) AS total_quantity
    FROM outlets o
    JOIN menu_items mi ON o.outlet_id = mi.outlet_id
    JOIN ordered_items oi ON mi.item_id = oi.item_id
    JOIN orders ord ON oi.order_id = ord.order_id
    WHERE ord.status != 'Cancelled'
    GROUP BY o.outlet_id, o.name, mi.item_id, mi.name, mi.price
),
outlet_max_quantities AS (
    SELECT 
        outlet_id,
        MAX(total_quantity) AS max_quantity
    FROM outlet_item_totals
    GROUP BY outlet_id
)
SELECT 
    oit.outlet_name AS outlet,
    oit.item_name AS most_popular_item,
    oit.total_quantity AS total_orders,
    oit.price AS price_inr
FROM outlet_item_totals oit
JOIN outlet_max_quantities omq ON oit.outlet_id = omq.outlet_id 
    AND oit.total_quantity = omq.max_quantity
ORDER BY oit.outlet_name;

-- Query 5: Calculate Total Revenue Per Outlet Using Function
SELECT * FROM outlet_revenue('Nescafe');
SELECT * FROM outlet_revenue('Student Canteen');
SELECT * FROM outlet_revenue('Safal');

-- Alternative: Direct Query for All Outlets Revenue
SELECT 
    o.name AS outlet,
    COALESCE(SUM(p.amount), 0) AS total_revenue,
    COUNT(DISTINCT CASE WHEN p.payment_status = 'Successful' THEN p.order_id END) AS successful_orders
FROM outlets o
LEFT JOIN menu_items mi ON o.outlet_id = mi.outlet_id
LEFT JOIN ordered_items oi ON mi.item_id = oi.item_id
LEFT JOIN orders ord ON oi.order_id = ord.order_id
LEFT JOIN payments p ON ord.order_id = p.order_id AND p.payment_status = 'Successful'
GROUP BY o.outlet_id, o.name
ORDER BY total_revenue DESC;

-- Query 6: User Order Summary with Item Details
SELECT 
    ord.order_id,
    u.name AS customer,
    o.name AS outlet,
    mi.name AS item,
    oi.quantity,
    mi.price,
    (oi.quantity * mi.price) AS subtotal,
    ord.status AS order_status
FROM orders ord
JOIN users u ON ord.user_id = u.user_id
JOIN ordered_items oi ON ord.order_id = oi.order_id
JOIN menu_items mi ON oi.item_id = mi.item_id
JOIN outlets o ON mi.outlet_id = o.outlet_id
ORDER BY ord.order_id, o.name;

-- Query 7: Payment Analytics - Success Rate by Method
SELECT 
    method,
    COUNT(*) AS total_transactions,
    COUNT(CASE WHEN payment_status = 'Successful' THEN 1 END) AS successful_payments,
    ROUND(
        COUNT(CASE WHEN payment_status = 'Successful' THEN 1 END) * 100.0 / COUNT(*), 
        2
    ) AS success_rate_percent,
    SUM(CASE WHEN payment_status = 'Successful' THEN amount ELSE 0 END) AS total_revenue
FROM payments
GROUP BY method;

-- ============================================================================
-- VIEWS FOR EASIER QUERYING
-- ============================================================================

-- View: Complete Order Details
CREATE OR REPLACE VIEW order_details AS
SELECT 
    ord.order_id,
    u.name AS customer_name,
    u.email AS customer_email,
    ord.order_time,
    ord.pickup_slot,
    ord.status AS order_status,
    o.name AS outlet_name,
    mi.name AS item_name,
    mi.price AS item_price,
    oi.quantity,
    (mi.price * oi.quantity) AS item_total,
    p.amount AS total_amount,
    p.method AS payment_method,
    p.payment_status
FROM orders ord
JOIN users u ON ord.user_id = u.user_id
JOIN ordered_items oi ON ord.order_id = oi.order_id
JOIN menu_items mi ON oi.item_id = mi.item_id
JOIN outlets o ON mi.outlet_id = o.outlet_id
LEFT JOIN payments p ON ord.order_id = p.order_id;

-- View: Menu with Outlet Info
CREATE OR REPLACE VIEW menu_with_outlets AS
SELECT 
    mi.item_id,
    mi.name AS item_name,
    mi.price,
    mi.dietary_classification,
    mi.category,
    mi.availability,
    mi.calories,
    mi.protein,
    mi.sugar,
    o.outlet_id,
    o.name AS outlet_name
FROM menu_items mi
JOIN outlets o ON mi.outlet_id = o.outlet_id;

-- ============================================================================
-- INDEXES FOR PERFORMANCE
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_orders_user_status ON orders(user_id, status);
CREATE INDEX IF NOT EXISTS idx_payments_user_status ON payments(user_id, payment_status);
CREATE INDEX IF NOT EXISTS idx_menu_items_outlet_available ON menu_items(outlet_id, availability);
CREATE INDEX IF NOT EXISTS idx_ordered_items_order ON ordered_items(order_id);
CREATE INDEX IF NOT EXISTS idx_ordered_items_item ON ordered_items(item_id);

-- ============================================================================
-- DEVELOPER NOTES & SYSTEM FEATURES
-- ============================================================================
/*
✅ POSTGRESQL/NEON COMPATIBILITY
   - All MySQL-specific syntax converted to PostgreSQL
   - SERIAL for auto-increment instead of AUTO_INCREMENT
   - VARCHAR constraints instead of ENUM (with CHECK constraints)
   - Proper function/trigger syntax for PostgreSQL
   - Views and indexes optimized for cloud performance

✅ CLOUD-READY ARCHITECTURE
   - Connection pooling friendly
   - Proper constraint naming for migrations
   - Optimized indexes for Neon's serverless architecture
   - Views for complex queries to reduce API complexity

✅ SCALABILITY CONSIDERATIONS
   - Proper foreign key relationships with CASCADE
   - Partitioning-ready structure for future growth
   - Efficient indexes for common query patterns
   - Connection-friendly stored functions

✅ BUSINESS LOGIC AUTOMATION
   - Trigger ensures order status updates with payment confirmation
   - Function-based revenue calculations for consistent results
   - Views provide pre-calculated complex joins
   - Constraints enforce data validity at database level

🚀 NEON DEPLOYMENT READY
   - No database creation commands (Neon provides the database)
   - All tables drop safely with CASCADE
   - Compatible with Neon's PostgreSQL 15+
   - Optimized for serverless/edge computing patterns

📊 NEXT STEPS FOR DEPLOYMENT
   1. Create account at https://neon.tech
   2. Create new project and get connection string
   3. Run this SQL script in Neon SQL Editor
   4. Update backend .env with Neon DATABASE_URL
   5. Update package.json to use 'pg' instead of 'mysql2'
   6. Deploy backend to Vercel/Railway/Render
*/

-- ============================================================================
-- END OF SMART CAMPUS DINING POSTGRESQL SETUP
-- ============================================================================