import 'dotenv/config';
import express from 'express';
import { Pool } from 'pg';
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// PostgreSQL connection pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Test database connection
pool.connect((err, client, release) => {
  if (err) {
    console.error('❌ Error connecting to PostgreSQL database:', err.stack);
    return;
  }
  console.log('✅ PostgreSQL Database connected successfully!');
  release();
});

// ============================================================================
// AUTH ROUTES
// ============================================================================

// User Registration
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { name, email, password, mobile_no } = req.body;

    // Check if user already exists
    const userExists = await pool.query('SELECT user_id FROM users WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert new user
    const result = await pool.query(
      'INSERT INTO users (name, email, password, mobile_no) VALUES ($1, $2, $3, $4) RETURNING user_id, name, email',
      [name, email, hashedPassword, mobile_no]
    );

    res.status(201).json({
      message: 'User registered successfully',
      user: result.rows[0]
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// User Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = result.rows[0];

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.user_id, email: user.email },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '24h' }
    );

    // Remove password from response
    delete user.password;

    res.json({
      message: 'Login successful',
      user: {
        ...user,
        role: email.includes('admin') ? 'admin' : 'student'
      },
      token
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// ============================================================================
// OUTLET ROUTES
// ============================================================================

// Get all outlets
app.get('/api/outlets', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM outlets ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching outlets:', error);
    res.status(500).json({ message: 'Error fetching outlets' });
  }
});

// Get outlet by ID
app.get('/api/outlets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM outlets WHERE outlet_id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Outlet not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching outlet:', error);
    res.status(500).json({ message: 'Error fetching outlet' });
  }
});

// ============================================================================
// MENU ROUTES
// ============================================================================

// Get menu items by outlet
app.get('/api/outlets/:id/menu', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM menu_items WHERE outlet_id = $1 ORDER BY category, name',
      [id]
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching menu:', error);
    res.status(500).json({ message: 'Error fetching menu items' });
  }
});

// Get all menu items
app.get('/api/menu', async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT mi.*, o.name as outlet_name 
      FROM menu_items mi 
      JOIN outlets o ON mi.outlet_id = o.outlet_id 
      ORDER BY o.name, mi.category, mi.name
    `);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching all menu items:', error);
    res.status(500).json({ message: 'Error fetching menu items' });
  }
});

// Add menu item (Admin only)
app.post('/api/menu', async (req, res) => {
  try {
    const { name, price, dietary_classification, category, calories, protein, sugar, outlet_id } = req.body;
    
    const result = await pool.query(
      `INSERT INTO menu_items (name, price, dietary_classification, category, calories, protein, sugar, outlet_id) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [name, price, dietary_classification, category, calories, protein, sugar, outlet_id]
    );
    
    res.status(201).json({
      message: 'Menu item added successfully',
      item: result.rows[0]
    });
  } catch (error) {
    console.error('Error adding menu item:', error);
    res.status(500).json({ message: 'Error adding menu item' });
  }
});

// ============================================================================
// ORDER ROUTES
// ============================================================================

// Place new order
app.post('/api/orders', async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const { user_id, pickup_slot, items } = req.body;

    // Insert order
    const orderResult = await client.query(
      'INSERT INTO orders (user_id, pickup_slot) VALUES ($1, $2) RETURNING order_id',
      [user_id, pickup_slot]
    );
    
    const orderId = orderResult.rows[0].order_id;

    // Insert ordered items
    for (const item of items) {
      await client.query(
        'INSERT INTO ordered_items (order_id, item_id, quantity) VALUES ($1, $2, $3)',
        [orderId, item.item_id, item.quantity]
      );
    }

    await client.query('COMMIT');
    
    res.status(201).json({
      message: 'Order placed successfully',
      order_id: orderId
    });
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error placing order:', error);
    res.status(500).json({ message: 'Error placing order' });
  } finally {
    client.release();
  }
});

// Get orders by user
app.get('/api/orders/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    
    const result = await pool.query(`
      SELECT 
        o.order_id,
        o.order_time,
        o.pickup_slot,
        o.status,
        u.name as customer_name,
        p.amount as total_amount,
        p.method as payment_method,
        p.payment_status,
        json_agg(
          json_build_object(
            'item_id', mi.item_id,
            'name', mi.name,
            'price', mi.price,
            'quantity', oi.quantity
          )
        ) as items
      FROM orders o
      JOIN users u ON o.user_id = u.user_id
      LEFT JOIN ordered_items oi ON o.order_id = oi.order_id
      LEFT JOIN menu_items mi ON oi.item_id = mi.item_id
      LEFT JOIN payments p ON o.order_id = p.order_id
      WHERE o.user_id = $1
      GROUP BY o.order_id, o.order_time, o.pickup_slot, o.status, u.name, p.amount, p.method, p.payment_status
      ORDER BY o.order_time DESC
    `, [userId]);
    
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching user orders:', error);
    res.status(500).json({ message: 'Error fetching orders' });
  }
});

// ============================================================================
// PAYMENT ROUTES
// ============================================================================

// Process payment
app.post('/api/payments', async (req, res) => {
  try {
    const { order_id, user_id, amount, method } = req.body;
    
    const result = await pool.query(
      `INSERT INTO payments (order_id, user_id, amount, method, date, time, payment_status) 
       VALUES ($1, $2, $3, $4, CURRENT_DATE, CURRENT_TIME, 'Successful') RETURNING *`,
      [order_id, user_id, amount, method]
    );
    
    res.status(201).json({
      message: 'Payment processed successfully',
      payment: result.rows[0]
    });
  } catch (error) {
    console.error('Error processing payment:', error);
    res.status(500).json({ message: 'Error processing payment' });
  }
});

// ============================================================================
// ANALYTICS ROUTES (Admin)
// ============================================================================

// Get outlet revenue
app.get('/api/revenue/:outletName', async (req, res) => {
  try {
    const { outletName } = req.params;
    const result = await pool.query('SELECT * FROM outlet_revenue($1)', [outletName]);
    res.json(result.rows[0] || { outlet: outletName, total_revenue: 0 });
  } catch (error) {
    console.error('Error fetching revenue:', error);
    res.status(500).json({ message: 'Error fetching revenue data' });
  }
});

// Get all outlets revenue
app.get('/api/analytics/revenue', async (req, res) => {
  try {
    const result = await pool.query(`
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
      ORDER BY total_revenue DESC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ message: 'Error fetching analytics data' });
  }
});

// ============================================================================
// HEALTH CHECK
// ============================================================================

app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() as server_time');
    res.json({
      status: 'healthy',
      database: 'connected',
      timestamp: result.rows[0].server_time,
      message: 'Smart Campus Dining API is running!'
    });
  } catch (error) {
    res.status(500).json({
      status: 'unhealthy',
      database: 'disconnected',
      message: 'Database connection failed'
    });
  }
});

// ============================================================================
// SERVER STARTUP
// ============================================================================

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════╗
║   🍽️  Smart Campus Dining API Server            ║
║                                                   ║
║   Server running on: http://localhost:${PORT}     ║
║   Environment: ${process.env.NODE_ENV || 'development'}                      ║
║   Database: PostgreSQL (Neon)                    ║
║                                                   ║
║   Available endpoints:                            ║
║   • POST   /api/auth/signup                       ║
║   • POST   /api/auth/login                        ║
║   • GET    /api/outlets                           ║
║   • GET    /api/outlets/:id/menu                  ║
║   • GET    /api/menu                              ║
║   • POST   /api/orders                            ║
║   • GET    /api/orders/user/:userId               ║
║   • POST   /api/payments                          ║
║   • GET    /api/revenue/:outletName               ║
║   • GET    /api/analytics/revenue                 ║
║   • GET    /api/health                            ║
║                                                   ║
║   Press Ctrl+C to stop                            ║
╚═══════════════════════════════════════════════════╝
  `);
});

// Error handling
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});