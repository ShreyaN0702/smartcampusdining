/**
 * Format currency to Indian Rupees
 * @param {number} amount - Amount to format
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2
  }).format(amount);
};

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  const d = new Date(date);
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
};

/**
 * Format time to readable string
 * @param {string|Date} date - Date/time to format
 * @returns {string} Formatted time string
 */
export const formatTime = (date) => {
  const d = new Date(date);
  return d.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
};

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} True if valid
 */
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate mobile number (Indian format)
 * @param {string} mobile - Mobile number to validate
 * @returns {boolean} True if valid
 */
export const validateMobile = (mobile) => {
  const mobileRegex = /^[6-9]\d{9}$/;
  return mobileRegex.test(mobile);
};

/**
 * Get order status color class
 * @param {string} status - Order status
 * @returns {string} CSS class name
 */
export const getOrderStatusColor = (status) => {
  const statusColors = {
    'Waiting': 'text-yellow-600 bg-yellow-100',
    'Ready': 'text-green-600 bg-green-100',
    'Cancelled': 'text-red-600 bg-red-100'
  };
  return statusColors[status] || 'text-gray-600 bg-gray-100';
};

/**
 * Calculate total calories for cart items
 * @param {Array} items - Cart items
 * @returns {number} Total calories
 */
export const calculateTotalCalories = (items) => {
  return items.reduce((total, item) => {
    return total + (item.calories * item.quantity);
  }, 0);
};

/**
 * Calculate total nutrition for cart items
 * @param {Array} items - Cart items
 * @returns {Object} Nutrition totals
 */
export const calculateNutrition = (items) => {
  return items.reduce((totals, item) => {
    return {
      calories: totals.calories + (item.calories * item.quantity),
      protein: totals.protein + (item.protein * item.quantity),
      sugar: totals.sugar + (item.sugar * item.quantity)
    };
  }, { calories: 0, protein: 0, sugar: 0 });
};

/**
 * Generate pickup time slots
 * @param {number} count - Number of slots to generate
 * @param {number} intervalMinutes - Interval between slots
 * @returns {Array} Array of time slot strings
 */
export const generatePickupSlots = (count = 8, intervalMinutes = 15) => {
  const slots = [];
  const now = new Date();
  
  // Start from 30 minutes from now
  const startTime = new Date(now.getTime() + 30 * 60000);
  
  for (let i = 0; i < count; i++) {
    const slotTime = new Date(startTime.getTime() + i * intervalMinutes * 60000);
    const hours = slotTime.getHours().toString().padStart(2, '0');
    const minutes = slotTime.getMinutes().toString().padStart(2, '0');
    slots.push(`${hours}:${minutes}`);
  }
  
  return slots;
};

/**
 * Debounce function for search inputs
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} Debounced function
 */
export const debounce = (func, wait = 300) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

/**
 * Local storage helpers with error handling
 */
export const storage = {
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },
  
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },
  
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },
  
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

/**
 * Check if user is authenticated
 * @returns {boolean} True if authenticated
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  return !!(token && user);
};

/**
 * Get current user from localStorage
 * @returns {Object|null} User object or null
 */
export const getCurrentUser = () => {
  return storage.get('user');
};

/**
 * Logout user and clear storage
 */
export const logout = () => {
  storage.remove('user');
  storage.remove('token');
  window.location.href = '/login';
};

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} length - Maximum length
 * @returns {string} Truncated text
 */
export const truncate = (text, length = 50) => {
  if (!text) return '';
  return text.length > length ? text.substring(0, length) + '...' : text;
};

/**
 * Get dietary classification badge color
 * @param {string} classification - Dietary classification
 * @returns {string} CSS class name
 */
export const getDietaryBadgeColor = (classification) => {
  const colors = {
    'Veg': 'bg-green-100 text-green-700 border-green-300',
    'Non-Veg': 'bg-red-100 text-red-700 border-red-300',
    'Vegan': 'bg-green-200 text-green-800 border-green-400',
    'Egg': 'bg-yellow-100 text-yellow-700 border-yellow-300'
  };
  return colors[classification] || 'bg-gray-100 text-gray-700 border-gray-300';
};

export default {
  formatCurrency,
  formatDate,
  formatTime,
  validateEmail,
  validateMobile,
  getOrderStatusColor,
  calculateTotalCalories,
  calculateNutrition,
  generatePickupSlots,
  debounce,
  storage,
  isAuthenticated,
  getCurrentUser,
  logout,
  truncate,
  getDietaryBadgeColor
};
