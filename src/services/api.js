import axios from 'axios';

// Base API URL - automatically detects environment
const API_BASE_URL = (() => {
  // Check if we have a Vite environment variable
  if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) {
    return String(import.meta.env.VITE_API_BASE_URL);
  }
  
  // For development, use local Express server
  if (typeof window !== 'undefined') {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      return 'http://localhost:5000/api';
    }
    // For Vercel deployment, use relative paths (same domain)
    return '/api';
  }
  
  // Fallback to localhost for development
  return 'http://localhost:5000/api';
})();

// Toggle between mock and real API - Set to true to use Neon database
const USE_REAL_API = true; // Changed to true to connect to Neon database

console.log('API Configuration:', {
  USE_REAL_API,
  API_BASE_URL,
  VITE_USE_REAL_API: import.meta.env.VITE_USE_REAL_API,
  envMode: import.meta.env.MODE
});

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ====================
// MOCK DATA - Replace with real API calls when backend is ready
// ====================

const MOCK_OUTLETS = [
  { outlet_id: 1, name: 'Nescafe' },
  { outlet_id: 2, name: 'Student Canteen' },
  { outlet_id: 3, name: 'Safal' }
];

const MOCK_MENU_ITEMS = {
  1: [ // Nescafe
    { item_id: 1, name: 'Café Latte', price: 120, dietary_classification: 'Veg', category: 'Beverages', availability: true, calories: 150, protein: 8.5, sugar: 14.0, outlet_id: 1 },
    { item_id: 2, name: 'Irish Frappe', price: 160, dietary_classification: 'Veg', category: 'Beverages', availability: true, calories: 250, protein: 6.0, sugar: 32.0, outlet_id: 1 },
    { item_id: 3, name: 'Hazelnut Frappe', price: 180, dietary_classification: 'Veg', category: 'Beverages', availability: true, calories: 280, protein: 7.0, sugar: 38.0, outlet_id: 1 },
    { item_id: 4, name: 'Cappuccino', price: 110, dietary_classification: 'Veg', category: 'Beverages', availability: true, calories: 140, protein: 7.5, sugar: 12.0, outlet_id: 1 },
    { item_id: 5, name: 'Cold Coffee', price: 130, dietary_classification: 'Veg', category: 'Beverages', availability: true, calories: 200, protein: 8.0, sugar: 25.0, outlet_id: 1 }
  ],
  2: [ // Student Canteen
    { item_id: 6, name: 'Rajma Chawal', price: 90, dietary_classification: 'Veg', category: 'Main Course', availability: true, calories: 350, protein: 12.0, sugar: 5.0, outlet_id: 2 },
    { item_id: 7, name: 'Chole Bhature', price: 100, dietary_classification: 'Veg', category: 'Main Course', availability: true, calories: 420, protein: 14.0, sugar: 7.0, outlet_id: 2 },
    { item_id: 8, name: 'Sambhar Dosa', price: 80, dietary_classification: 'Veg', category: 'Main Course', availability: true, calories: 310, protein: 8.0, sugar: 4.0, outlet_id: 2 },
    { item_id: 9, name: 'Aloo Paratha', price: 70, dietary_classification: 'Veg', category: 'Main Course', availability: true, calories: 280, protein: 7.0, sugar: 3.0, outlet_id: 2 },
    { item_id: 10, name: 'Paneer Butter Masala', price: 120, dietary_classification: 'Veg', category: 'Main Course', availability: true, calories: 380, protein: 16.0, sugar: 6.0, outlet_id: 2 }
  ],
  3: [ // Safal
    { item_id: 11, name: 'Milkshake', price: 70, dietary_classification: 'Veg', category: 'Beverages', availability: true, calories: 200, protein: 9.0, sugar: 28.0, outlet_id: 3 },
    { item_id: 12, name: 'Ice Cream', price: 60, dietary_classification: 'Veg', category: 'Desserts', availability: true, calories: 250, protein: 5.0, sugar: 30.0, outlet_id: 3 },
    { item_id: 13, name: 'Maggi', price: 50, dietary_classification: 'Veg', category: 'Snacks', availability: true, calories: 310, protein: 8.5, sugar: 6.0, outlet_id: 3 },
    { item_id: 14, name: 'Sandwich', price: 40, dietary_classification: 'Veg', category: 'Snacks', availability: true, calories: 220, protein: 9.0, sugar: 4.0, outlet_id: 3 },
    { item_id: 15, name: 'Fruit Salad', price: 80, dietary_classification: 'Veg', category: 'Healthy', availability: true, calories: 120, protein: 2.0, sugar: 22.0, outlet_id: 3 }
  ]
};

let MOCK_ORDERS = [
  {
    order_id: 1,
    user_id: 1,
    items: [
      { item_id: 1, quantity: 2 },
      { item_id: 2, quantity: 1 }
    ],
    order_time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    pickup_slot: '14:30 - 15:00',
    status: 'Ready'
  },
  {
    order_id: 2,
    user_id: 1,
    items: [
      { item_id: 4, quantity: 1 },
      { item_id: 5, quantity: 2 }
    ],
    order_time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    pickup_slot: '12:00 - 12:30',
    status: 'Ready'
  },
  {
    order_id: 3,
    user_id: 1,
    items: [
      { item_id: 8, quantity: 1 },
      { item_id: 9, quantity: 1 }
    ],
    order_time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    pickup_slot: '16:00 - 16:30',
    status: 'Waiting'
  }
];
let orderIdCounter = 4;

// Mock user storage for registration/login
let MOCK_USERS = {};

// ====================
// AUTH APIs
// ====================

export const loginUser = async (credentials) => {
  if (!USE_REAL_API) {
    // Mock login
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (credentials.email && credentials.password) {
          // Check if user exists in mock storage
          const mockUser = MOCK_USERS[credentials.email];
          
          // Use registered name or default
          const userName = mockUser ? mockUser.name : 'User';
          
          resolve({
            user: {
              user_id: 1,
              name: userName,
              email: credentials.email,
              mobile_no: mockUser?.mobile_no || '9876543210',
              role: credentials.email.includes('admin') ? 'admin' : 'student'
            },
            token: 'mock_jwt_token_' + Date.now()
          });
        } else {
          reject({ message: 'Invalid credentials' });
        }
      }, 500);
    });
  }

  // Real API call
  const response = await api.post('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (userData) => {
  if (!USE_REAL_API) {
    // Mock registration
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (userData.email && userData.password && userData.name) {
          // Store user in mock storage
          MOCK_USERS[userData.email] = {
            name: userData.name,
            email: userData.email,
            mobile_no: userData.mobile_no
          };
          console.log('Mock registration successful:', userData.email, 'Name:', userData.name);
          resolve({ message: 'User registered successfully' });
        } else {
          console.error('Mock registration failed: missing fields');
          reject({ message: 'Registration failed - missing required fields' });
        }
      }, 500);
    });
  }

  // Real API call
  try {
    const response = await api.post('/auth/signup', userData);
    return response.data;
  } catch (error) {
    console.error('Registration API error:', error);
    throw error;
  }
};

// ====================
// OUTLET APIs
// ====================

export const getOutlets = async () => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_OUTLETS);
      }, 300);
    });
  }

  // Real API call
  const response = await api.get('/outlets');
  return response.data;
};

export const getOutletById = async (outletId) => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        const outlet = MOCK_OUTLETS.find(o => o.outlet_id === parseInt(outletId));
        resolve(outlet);
      }, 300);
    });
  }

  // Real API call
  const response = await api.get(`/outlets/${outletId}?id=${outletId}`);
  return response.data;
};

export const getOutletRevenue = async (outletName) => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockRevenues = {
          'Nescafe': 5430,
          'Student Canteen': 8920,
          'Safal': 3250
        };
        resolve({ 
          outlet: outletName, 
          total_revenue: mockRevenues[outletName] || 0 
        });
      }, 300);
    });
  }

  // Real API call
  const response = await api.get(`/revenue/${outletName}?outletName=${encodeURIComponent(outletName)}`);
  return response.data;
};

// ====================
// MENU APIs
// ====================

export const getMenuByOutlet = async (outletId) => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(MOCK_MENU_ITEMS[outletId] || []);
      }, 400);
    });
  }

  // Real API call
  const response = await api.get(`/outlets/${outletId}/menu?id=${outletId}`);
  return response.data;
};

export const addMenuItem = async (itemData) => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ message: 'Item added successfully', item_id: Date.now() });
      }, 500);
    });
  }

  // Real API call
  const response = await api.post('/menu', itemData);
  return response.data;
};

export const deleteMenuItem = async (itemId) => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ message: 'Item deleted successfully' });
      }, 300);
    });
  }

  // Real API call
  const response = await api.delete(`/menu/${itemId}`);
  return response.data;
};

// ====================
// ORDER APIs
// ====================

export const placeOrder = async (orderData) => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        const orderId = orderIdCounter++;
        const newOrder = {
          order_id: orderId,
          user_id: orderData.user_id,
          order_time: new Date().toISOString(),
          pickup_slot: orderData.pickup_slot,
          status: 'Waiting',
          items: orderData.items
        };
        MOCK_ORDERS.push(newOrder);
        resolve({ order_id: orderId, message: 'Order placed successfully' });
      }, 500);
    });
  }

  // Real API call
  const response = await api.post('/orders', orderData);
  return response.data;
};

export const getOrdersByUser = async (userId) => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        const userOrders = MOCK_ORDERS.map(order => {
          // Get items details
          const itemsWithDetails = order.items.map(item => {
            const allItems = Object.values(MOCK_MENU_ITEMS).flat();
            const itemDetails = allItems.find(i => i.item_id === item.item_id);
            return {
              ...item,
              name: itemDetails?.name,
              price: itemDetails?.price
            };
          });

          // Calculate total
          const total = itemsWithDetails.reduce((sum, item) => 
            sum + (item.price * item.quantity), 0
          );

          return {
            ...order,
            items: itemsWithDetails,
            total_amount: total,
            payment_method: 'UPI',
            payment_status: 'Successful',
            outlet_name: 'Nescafe' // Default for mock
          };
        });
        resolve(userOrders);
      }, 400);
    });
  }

  // Real API call
  const response = await api.get(`/orders/user/${userId}?userId=${userId}`);
  return response.data;
};

// ====================
// PAYMENT APIs
// ====================

export const createPayment = async (paymentData) => {
  if (!USE_REAL_API) {
    // Mock data
    return new Promise((resolve) => {
      setTimeout(() => {
        // Update order status to Ready after successful payment
        const order = MOCK_ORDERS.find(o => o.order_id === paymentData.order_id);
        if (order) {
          order.status = 'Ready';
        }
        resolve({ 
          payment_id: Date.now(), 
          message: 'Payment successful',
          payment_status: 'Successful'
        });
      }, 1000);
    });
  }

  // Real API call
  const response = await api.post('/payments', paymentData);
  return response.data;
};

// Export API instance for custom calls
export default api;
