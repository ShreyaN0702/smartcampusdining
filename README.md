# 🍽️ Smart Campus Dining - Frontend

A modern, responsive React.js application for pre-ordering meals from campus food outlets. Built as a final-year DBMS mini-project with a focus on user experience and clean design.

![Smart Campus Dining](https://img.shields.io/badge/React-18.2.0-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.6-38bdf8)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

### Student Features
- 🔐 **User Authentication** - Secure login and signup with session management
- 🏪 **Outlet Browsing** - View all campus outlets (Nescafe, Student Canteen, Safal)
- 🍕 **Menu Exploration** - Browse menu items with prices, categories, and nutritional info
- 🥗 **Nutritional Information** - View calories, protein, and sugar content for each item
- 🛒 **Smart Cart** - Add items, adjust quantities, and review before checkout
- ⏰ **Pickup Slots** - Select preferred pickup time to skip queues
- 💳 **Multiple Payment Methods** - Pay via UPI or Cash on Pickup
- 📦 **Order Tracking** - View order history with status updates (Waiting/Ready/Cancelled)
- 👤 **Profile Management** - Edit personal information

### Admin Features (Optional)
- 📊 **Revenue Analytics** - View total revenue per outlet using stored procedures
- ➕ **Menu Management** - Add or remove menu items dynamically
- 📈 **Dashboard Stats** - Track orders, revenue, and outlet performance

## 🎨 Design Philosophy

- **Campus-Themed Colors** - Soft greens, beige, and latte browns for a welcoming vibe
- **Responsive Design** - Works seamlessly on mobile, tablet, and desktop
- **Smooth Animations** - Hover effects, transitions, and loading states
- **Clean Typography** - Poppins for headings, Inter for body text
- **Intuitive UX** - Clear navigation with icon-based actions

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API (Node.js/Express or Flask) - *Optional, currently uses mock data*

### Installation

1. **Clone the repository**
   ```bash
   cd project-dbms/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   └── Navbar.jsx
│   ├── pages/          # Page components
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── MenuPage.jsx
│   │   ├── Cart.jsx
│   │   ├── MyOrders.jsx
│   │   ├── Profile.jsx
│   │   └── AdminDashboard.jsx
│   ├── services/       # API calls
│   │   └── api.js
│   ├── utils/          # Helper functions
│   │   └── helpers.js
│   ├── App.jsx         # Main app with routing
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🔌 API Integration

The app is structured to work with a REST API backend. Currently using **mock data** for demonstration.

### API Endpoints Expected

| Action | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| User signup | POST | `/api/signup` | Register new user |
| User login | POST | `/api/login` | Authenticate user |
| Get outlets | GET | `/api/outlets` | Fetch all outlets |
| Get menu | GET | `/api/outlet/:id/menu` | Get menu items by outlet |
| Place order | POST | `/api/order` | Create new order |
| Get user orders | GET | `/api/user/:id/orders` | Fetch order history |
| Make payment | POST | `/api/payment` | Process payment |
| Get revenue | GET | `/api/revenue/:outletName` | Outlet revenue (admin) |

### Connecting to Real Backend

1. Update `API_BASE_URL` in `src/services/api.js`:
   ```javascript
   const API_BASE_URL = 'http://your-backend-url:port/api';
   ```

2. Uncomment real API calls and comment out mock implementations in `api.js`

3. Ensure CORS is enabled on your backend

## 🎯 Usage Guide

### For Students

1. **Sign Up / Login**
   - Create an account with college email
   - Login with credentials

2. **Browse Outlets**
   - View available outlets on dashboard
   - Click any outlet to see its menu

3. **Order Food**
   - Add items to cart with quantity
   - Review cart and select pickup time
   - Choose payment method (UPI/Cash)
   - Place order

4. **Track Orders**
   - Go to "My Orders" to see order history
   - Check status (Waiting → Ready)
   - Collect order at selected time

### For Admins

1. **Login with admin credentials**
   - Use email containing 'admin' for demo access

2. **View Analytics**
   - See revenue per outlet
   - Track total orders and performance

3. **Manage Menu**
   - Add new menu items with details
   - Update outlet offerings

## 🛠️ Tech Stack

- **Frontend Framework:** React 18.2.0
- **Routing:** React Router DOM 6.20.0
- **Styling:** Tailwind CSS 3.3.6
- **HTTP Client:** Axios 1.6.2
- **Icons:** Lucide React 0.294.0
- **Build Tool:** Vite 5.0.8
- **Package Manager:** npm

## 🎨 Color Palette

```css
--campus-green: #4a7c59
--campus-light-green: #7fb069
--campus-beige: #f5f3e7
--campus-latte: #c8b8a2
--campus-brown: #6f4e37
--campus-cream: #faf8f3
```

## 📸 Screenshots

### Login Page
Clean authentication with campus-themed design

### Dashboard
Browse all outlets with quick stats and info cards

### Menu Page
View items with nutritional info and add to cart

### Cart & Checkout
Review items, select pickup slot, and complete payment

### My Orders
Track order history with status updates

## 🚧 Future Enhancements

- [ ] Real-time order status updates via WebSockets
- [ ] Push notifications for order ready alerts
- [ ] QR code for order verification
- [ ] Favorites and repeat orders
- [ ] Dietary filters (Veg/Non-Veg/Vegan)
- [ ] Rating and reviews system
- [ ] Multiple delivery locations
- [ ] Dark mode support
- [ ] Multi-language support

## 🤝 Contributing

This is a college project, but suggestions are welcome!

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Backend Integration Guide

### Node.js + Express Backend

```javascript
// Example: Get outlets endpoint
app.get('/api/outlets', async (req, res) => {
  const outlets = await db.query('SELECT * FROM OUTLET');
  res.json(outlets);
});
```

### Flask Backend

```python
# Example: Get outlets endpoint
@app.route('/api/outlets', methods=['GET'])
def get_outlets():
    outlets = Outlet.query.all()
    return jsonify([o.to_dict() for o in outlets])
```

## 🐛 Known Issues

- CSS warnings about @tailwind/@apply are expected (PostCSS/Tailwind features)
- Mock data resets on page refresh
- Admin access is demo-only (check for 'admin' in email)

## 📄 License

This project is created for educational purposes as part of a DBMS mini-project.

## 👥 Authors

- **Your Name** - *Final Year Student* - DBMS Mini-Project 2025

## 🙏 Acknowledgments

- Campus dining staff for inspiration
- React and Tailwind communities
- Lucide for beautiful icons
- College faculty for project guidance

## 📞 Support

For questions or issues:
- Create an issue in the repository
- Email: your.email@college.edu

---

**Made with 💚 for campus students | 2025**

*Skip the queue, savor the moment ☕*
