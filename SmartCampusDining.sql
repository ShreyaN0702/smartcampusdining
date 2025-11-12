-- ============================================================================
-- SMART CAMPUS DINING - DATABASE SETUP
-- A streamlined food ordering system for campus outlets
-- ============================================================================
-- Project: Final Year DBMS Mini-Project
-- Purpose: Backend database for pre-ordering meals, queue management,
--          and nutritional information across campus food outlets
-- ============================================================================

DROP DATABASE IF EXISTS SmartCampusDining;
CREATE DATABASE SmartCampusDining;
USE SmartCampusDining;

-- ============================================================================
-- TABLE DEFINITIONS
-- ============================================================================

-- USER TABLE
-- Stores student/staff credentials and contact information
CREATE TABLE USER (
    User_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Email VARCHAR(100) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    Mobile_no VARCHAR(15) NOT NULL,
    INDEX idx_email (Email)
) ENGINE=InnoDB;

-- OUTLET TABLE
-- Maintains list of campus food outlets
CREATE TABLE OUTLET (
    Outlet_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) UNIQUE NOT NULL
) ENGINE=InnoDB;

-- MENU_ITEMS TABLE
-- Stores menu items with pricing, nutritional info, and availability
CREATE TABLE MENU_ITEMS (
    Item_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Price DECIMAL(10, 2) NOT NULL CHECK (Price > 0),
    Dietary_Classification ENUM('Veg', 'Non-Veg', 'Vegan', 'Egg') NOT NULL,
    Category VARCHAR(50),
    Availability BOOLEAN DEFAULT TRUE,
    Calories INT,
    Protein DECIMAL(5, 2),
    Sugar DECIMAL(5, 2),
    Outlet_ID INT NOT NULL,
    FOREIGN KEY (Outlet_ID) REFERENCES OUTLET(Outlet_ID) ON DELETE CASCADE,
    INDEX idx_outlet (Outlet_ID),
    INDEX idx_availability (Availability)
) ENGINE=InnoDB;

-- ORDER TABLE
-- Tracks customer orders with status and pickup timing
CREATE TABLE `ORDER` (
    Order_ID INT AUTO_INCREMENT PRIMARY KEY,
    Order_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    Pickup_slot TIME,
    Status ENUM('Waiting', 'Ready', 'Cancelled') DEFAULT 'Waiting',
    User_ID INT NOT NULL,
    FOREIGN KEY (User_ID) REFERENCES USER(User_ID) ON DELETE CASCADE,
    INDEX idx_user (User_ID),
    INDEX idx_status (Status),
    INDEX idx_order_time (Order_time)
) ENGINE=InnoDB;

-- ORDERED_ITEMS TABLE
-- Junction table linking orders to menu items with quantities
CREATE TABLE ORDERED_ITEMS (
    Order_ID INT NOT NULL,
    Item_ID INT NOT NULL,
    Quantity INT NOT NULL CHECK (Quantity > 0),
    PRIMARY KEY (Order_ID, Item_ID),
    FOREIGN KEY (Order_ID) REFERENCES `ORDER`(Order_ID) ON DELETE CASCADE,
    FOREIGN KEY (Item_ID) REFERENCES MENU_ITEMS(Item_ID) ON DELETE CASCADE
) ENGINE=InnoDB;

-- PAYMENT TABLE
-- Records payment transactions and status
CREATE TABLE PAYMENT (
    Payment_ID INT AUTO_INCREMENT PRIMARY KEY,
    Amount DECIMAL(10, 2) NOT NULL CHECK (Amount > 0),
    Method ENUM('UPI', 'Cash') NOT NULL,
    Date DATE NOT NULL,
    Time TIME NOT NULL,
    Payment_status ENUM('Pending', 'Successful', 'Failed') DEFAULT 'Pending',
    User_ID INT NOT NULL,
    Order_ID INT UNIQUE NOT NULL,
    FOREIGN KEY (User_ID) REFERENCES USER(User_ID) ON DELETE CASCADE,
    FOREIGN KEY (Order_ID) REFERENCES `ORDER`(Order_ID) ON DELETE CASCADE,
    INDEX idx_payment_status (Payment_status),
    INDEX idx_date (Date)
) ENGINE=InnoDB;

-- ============================================================================
-- SAMPLE DATA INSERTION
-- ============================================================================

-- Insert Users
INSERT INTO USER (Name, Email, Password, Mobile_no) VALUES
('Aarav Sharma', 'aarav.sharma@college.edu', 'hashed_pass_123', '9876543210'),
('Priya Patel', 'priya.patel@college.edu', 'hashed_pass_456', '9876543211'),
('Rohan Gupta', 'rohan.gupta@college.edu', 'hashed_pass_789', '9876543212'),
('Ananya Singh', 'ananya.singh@college.edu', 'hashed_pass_321', '9876543213'),
('Vivek Kumar', 'vivek.kumar@college.edu', 'hashed_pass_654', '9876543214');

-- Insert Outlets
INSERT INTO OUTLET (Name) VALUES
('Nescafe'),
('Student Canteen'),
('Safal');

-- Insert Menu Items for Nescafe (Outlet_ID = 1)
INSERT INTO MENU_ITEMS (Name, Price, Dietary_Classification, Category, Availability, Calories, Protein, Sugar, Outlet_ID) VALUES
('Café Latte', 120.00, 'Veg', 'Beverages', TRUE, 150, 8.5, 14.0, 1),
('Irish Frappe', 160.00, 'Veg', 'Beverages', TRUE, 250, 6.0, 32.0, 1),
('Hazelnut Frappe', 180.00, 'Veg', 'Beverages', TRUE, 280, 7.0, 38.0, 1),
('Cappuccino', 110.00, 'Veg', 'Beverages', TRUE, 140, 7.5, 12.0, 1),
('Cold Coffee', 130.00, 'Veg', 'Beverages', TRUE, 200, 8.0, 25.0, 1);

-- Insert Menu Items for Student Canteen (Outlet_ID = 2)
INSERT INTO MENU_ITEMS (Name, Price, Dietary_Classification, Category, Availability, Calories, Protein, Sugar, Outlet_ID) VALUES
('Rajma Chawal', 90.00, 'Veg', 'Main Course', TRUE, 350, 12.0, 5.0, 2),
('Chole Bhature', 100.00, 'Veg', 'Main Course', TRUE, 420, 14.0, 7.0, 2),
('Sambhar Dosa', 80.00, 'Veg', 'Main Course', TRUE, 310, 8.0, 4.0, 2),
('Aloo Paratha', 70.00, 'Veg', 'Main Course', TRUE, 280, 7.0, 3.0, 2),
('Paneer Butter Masala', 120.00, 'Veg', 'Main Course', TRUE, 380, 16.0, 6.0, 2);

-- Insert Menu Items for Safal (Outlet_ID = 3)
INSERT INTO MENU_ITEMS (Name, Price, Dietary_Classification, Category, Availability, Calories, Protein, Sugar, Outlet_ID) VALUES
('Milkshake', 70.00, 'Veg', 'Beverages', TRUE, 200, 9.0, 28.0, 3),
('Ice Cream', 60.00, 'Veg', 'Desserts', TRUE, 250, 5.0, 30.0, 3),
('Maggi', 50.00, 'Veg', 'Snacks', TRUE, 310, 8.5, 6.0, 3),
('Sandwich', 40.00, 'Veg', 'Snacks', TRUE, 220, 9.0, 4.0, 3),
('Fruit Salad', 80.00, 'Veg', 'Healthy', TRUE, 120, 2.0, 22.0, 3);

-- Insert Sample Orders
INSERT INTO `ORDER` (Order_time, Pickup_slot, Status, User_ID) VALUES
('2024-11-10 09:30:00', '10:00:00', 'Ready', 1),
('2024-11-10 10:15:00', '10:45:00', 'Waiting', 2),
('2024-11-10 11:00:00', '11:30:00', 'Ready', 3),
('2024-11-10 12:30:00', '13:00:00', 'Waiting', 4),
('2024-11-10 13:45:00', '14:15:00', 'Cancelled', 5);

-- Insert Ordered Items
INSERT INTO ORDERED_ITEMS (Order_ID, Item_ID, Quantity) VALUES
(1, 1, 2),  -- Aarav ordered 2 Café Lattes
(1, 4, 1),  -- Aarav ordered 1 Cappuccino
(2, 6, 1),  -- Priya ordered 1 Rajma Chawal
(2, 9, 1),  -- Priya ordered 1 Aloo Paratha
(3, 11, 2), -- Rohan ordered 2 Milkshakes
(3, 13, 1), -- Rohan ordered 1 Maggi
(4, 7, 2),  -- Ananya ordered 2 Chole Bhature
(5, 2, 1);  -- Vivek ordered 1 Irish Frappe (but cancelled)

-- Insert Payments
INSERT INTO PAYMENT (Amount, Method, Date, Time, Payment_status, User_ID, Order_ID) VALUES
(350.00, 'UPI', '2024-11-10', '09:32:00', 'Successful', 1, 1),
(160.00, 'Cash', '2024-11-10', '10:17:00', 'Pending', 2, 2),
(190.00, 'UPI', '2024-11-10', '11:02:00', 'Successful', 3, 3),
(200.00, 'UPI', '2024-11-10', '12:32:00', 'Pending', 4, 4),
(160.00, 'Cash', '2024-11-10', '13:46:00', 'Failed', 5, 5);

-- ============================================================================
-- TRIGGERS
-- ============================================================================

-- Trigger: Auto-update Order Status to 'Ready' when Payment is Successful
DELIMITER $$

CREATE TRIGGER update_order_status_on_payment
AFTER UPDATE ON PAYMENT
FOR EACH ROW
BEGIN
    IF NEW.Payment_status = 'Successful' AND OLD.Payment_status != 'Successful' THEN
        UPDATE `ORDER`
        SET Status = 'Ready'
        WHERE Order_ID = NEW.Order_ID AND Status = 'Waiting';
    END IF;
END$$

DELIMITER ;

-- ============================================================================
-- STORED PROCEDURES
-- ============================================================================

-- Procedure: Calculate Total Revenue for a Given Outlet
DELIMITER $$

CREATE PROCEDURE OutletRevenue(IN outletName VARCHAR(100))
BEGIN
    SELECT 
        o.Name AS Outlet,
        COALESCE(SUM(p.Amount), 0) AS Total_Revenue
    FROM OUTLET o
    LEFT JOIN MENU_ITEMS mi ON o.Outlet_ID = mi.Outlet_ID
    LEFT JOIN ORDERED_ITEMS oi ON mi.Item_ID = oi.Item_ID
    LEFT JOIN `ORDER` ord ON oi.Order_ID = ord.Order_ID
    LEFT JOIN PAYMENT p ON ord.Order_ID = p.Order_ID AND p.Payment_status = 'Successful'
    WHERE o.Name = outletName
    GROUP BY o.Outlet_ID, o.Name;
END$$

DELIMITER ;

-- ============================================================================
-- ANALYTICAL QUERIES
-- ============================================================================

-- Query 1: Show All Available Items Per Outlet
-- Purpose: Display menu items currently available for ordering at each outlet
SELECT 
    o.Name AS Outlet,
    mi.Name AS Item,
    mi.Price AS Price_INR,
    mi.Category,
    mi.Dietary_Classification
FROM OUTLET o
JOIN MENU_ITEMS mi ON o.Outlet_ID = mi.Outlet_ID
WHERE mi.Availability = TRUE
ORDER BY o.Name, mi.Category, mi.Price;

-- Query 2: Display Nutritional Information for All Menu Items
-- Purpose: Provide health-conscious users with complete nutritional data
SELECT 
    o.Name AS Outlet,
    mi.Name AS Item,
    mi.Calories,
    mi.Protein AS Protein_g,
    mi.Sugar AS Sugar_g,
    mi.Dietary_Classification,
    mi.Price AS Price_INR
FROM MENU_ITEMS mi
JOIN OUTLET o ON mi.Outlet_ID = o.Outlet_ID
ORDER BY o.Name, mi.Calories DESC;

-- Query 3: Fetch All Orders Made by a Specific User (Example: User_ID = 1)
-- Purpose: Order history for user account management
SELECT 
    ord.Order_ID,
    u.Name AS Customer,
    ord.Order_time,
    ord.Pickup_slot,
    ord.Status,
    p.Amount AS Total_Amount,
    p.Method AS Payment_Method,
    p.Payment_status
FROM `ORDER` ord
JOIN USER u ON ord.User_ID = u.User_ID
LEFT JOIN PAYMENT p ON ord.Order_ID = p.Order_ID
WHERE ord.User_ID = 1
ORDER BY ord.Order_time DESC;

-- Query 4: Find Most Popular Item Per Outlet
-- Purpose: Identify bestsellers for inventory and marketing decisions
SELECT 
    o.Name AS Outlet,
    mi.Name AS Most_Popular_Item,
    SUM(oi.Quantity) AS Total_Orders,
    mi.Price AS Price_INR
FROM OUTLET o
JOIN MENU_ITEMS mi ON o.Outlet_ID = mi.Outlet_ID
JOIN ORDERED_ITEMS oi ON mi.Item_ID = oi.Item_ID
JOIN `ORDER` ord ON oi.Order_ID = ord.Order_ID
WHERE ord.Status != 'Cancelled'
GROUP BY o.Outlet_ID, o.Name, mi.Item_ID, mi.Name, mi.Price
HAVING SUM(oi.Quantity) = (
    SELECT MAX(total_qty)
    FROM (
        SELECT SUM(oi2.Quantity) AS total_qty
        FROM ORDERED_ITEMS oi2
        JOIN MENU_ITEMS mi2 ON oi2.Item_ID = mi2.Item_ID
        JOIN `ORDER` ord2 ON oi2.Order_ID = ord2.Order_ID
        WHERE mi2.Outlet_ID = o.Outlet_ID AND ord2.Status != 'Cancelled'
        GROUP BY mi2.Item_ID
    ) AS subquery
)
ORDER BY o.Name;

-- Query 5: Calculate Total Revenue Per Outlet Using Stored Procedure
-- Purpose: Executive summary of financial performance
CALL OutletRevenue('Nescafe');
CALL OutletRevenue('Student Canteen');
CALL OutletRevenue('Safal');

-- Alternative: Direct Query for All Outlets Revenue
SELECT 
    o.Name AS Outlet,
    COALESCE(SUM(p.Amount), 0) AS Total_Revenue,
    COUNT(DISTINCT p.Order_ID) AS Successful_Orders
FROM OUTLET o
LEFT JOIN MENU_ITEMS mi ON o.Outlet_ID = mi.Outlet_ID
LEFT JOIN ORDERED_ITEMS oi ON mi.Item_ID = oi.Item_ID
LEFT JOIN `ORDER` ord ON oi.Order_ID = ord.Order_ID
LEFT JOIN PAYMENT p ON ord.Order_ID = p.Order_ID AND p.Payment_status = 'Successful'
GROUP BY o.Outlet_ID, o.Name
ORDER BY Total_Revenue DESC;

-- Query 6: User Order Summary with Item Details
-- Purpose: Detailed breakdown for customer service and order verification
SELECT 
    ord.Order_ID,
    u.Name AS Customer,
    o.Name AS Outlet,
    mi.Name AS Item,
    oi.Quantity,
    mi.Price,
    (oi.Quantity * mi.Price) AS Subtotal,
    ord.Status AS Order_Status
FROM `ORDER` ord
JOIN USER u ON ord.User_ID = u.User_ID
JOIN ORDERED_ITEMS oi ON ord.Order_ID = oi.Order_ID
JOIN MENU_ITEMS mi ON oi.Item_ID = mi.Item_ID
JOIN OUTLET o ON mi.Outlet_ID = o.Outlet_ID
ORDER BY ord.Order_ID, o.Name;

-- Query 7: Payment Analytics - Success Rate by Method
-- Purpose: Optimize payment gateway options based on user preferences
SELECT 
    Method,
    COUNT(*) AS Total_Transactions,
    SUM(CASE WHEN Payment_status = 'Successful' THEN 1 ELSE 0 END) AS Successful_Payments,
    ROUND(SUM(CASE WHEN Payment_status = 'Successful' THEN 1 ELSE 0 END) * 100.0 / COUNT(*), 2) AS Success_Rate_Percent,
    SUM(CASE WHEN Payment_status = 'Successful' THEN Amount ELSE 0 END) AS Total_Revenue
FROM PAYMENT
GROUP BY Method;

-- ============================================================================
-- DEVELOPER NOTES & SYSTEM FEATURES
-- ============================================================================
/*
✅ FRONTEND INTEGRATION READY
   - All tables use auto-increment PKs for easy REST API mapping
   - Enums defined for dropdown menus (Status, Payment_status, Method)
   - Indexes added on frequently queried columns for performance

✅ DYNAMIC OUTLET MANAGEMENT
   - New outlets can be added simply: INSERT INTO OUTLET (Name) VALUES ('New Outlet Name');
   - Menu items automatically link via Outlet_ID foreign key
   - Cascading deletes ensure data integrity

✅ SCALABILITY CONSIDERATIONS
   - InnoDB engine for ACID compliance and row-level locking
   - Proper indexing strategy for user lookups, order tracking, and reporting
   - Normalized design (3NF) prevents data redundancy

✅ BUSINESS LOGIC AUTOMATION
   - Trigger ensures order status updates in sync with payment confirmation
   - Stored procedure simplifies revenue reporting
   - Constraints enforce data validity (positive prices, valid statuses)

✅ SECURITY & BEST PRACTICES
   - Password field sized for hashed values (e.g., bcrypt output)
   - Unique constraints on Email to prevent duplicate accounts
   - CHECK constraints validate business rules at database level

📊 NEXT STEPS FOR DEVELOPMENT
   1. Implement password hashing in application layer (bcrypt/argon2)
   2. Add user roles table (Student, Staff, Admin) for access control
   3. Create views for common queries to simplify frontend data fetching
   4. Implement soft deletes for audit trail (add deleted_at timestamps)
   5. Add logging table for order status changes and payment attempts
   6. Consider partitioning ORDER/PAYMENT tables by date for performance
   7. Implement rate limiting for order placement to prevent abuse

🔐 SUBMISSION CHECKLIST
   ✓ All 6 tables created with proper relationships
   ✓ Sample data for 3 outlets (15 menu items total)
   ✓ Trigger for automatic order status update
   ✓ Stored procedure for revenue calculation
   ✓ 7 analytical queries covering key business needs
   ✓ Clean formatting with comments and sections
   ✓ Production-ready constraints and indexes
*/

-- ============================================================================
-- END OF SMART CAMPUS DINING DATABASE SETUP
-- ============================================================================
