# 🍽️ Smart Campus Dining

A modern, responsive React.js application for pre-ordering meals from campus food outlets. Built as a final-year DBMS mini-project with Vercel serverless backend and Neon PostgreSQL database.

![Smart Campus Dining](https://img.shields.io/badge/React-18.2.0-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3.6-38bdf8)
![Vercel](https://img.shields.io/badge/Vercel-Serverless-black)
![Neon](https://img.shields.io/badge/Neon-PostgreSQL-green)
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
smart-campus-dining/
├── public/                     # Static assets
├── src/
│   ├── components/             # Reusable components
│   │   └── Navbar.jsx
│   ├── pages/                  # Page components
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Dashboard.jsx
│   │   ├── MenuPage.jsx
│   │   ├── Cart.jsx
│   │   ├── MyOrders.jsx
│   │   ├── Profile.jsx
│   │   └── AdminDashboard.jsx
│   ├── services/               # API client
│   │   └── api.js
│   ├── utils/                  # Helper functions
│   │   └── helpers.js
│   ├── assets/                 # Images, logos
│   │   └── nsut_logo.js
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── api/                        # Serverless functions (Vercel)
│   ├── _db.js                  # Database connection pool
│   ├── health.js               # Health check endpoint
│   ├── outlets.js              # Outlets API
│   ├── menu.js                 # Menu API
│   ├── orders.js               # Orders API
│   ├── payments.js             # Payments API
│   ├── auth/
│   │   ├── login.js
│   │   └── signup.js
│   ├── outlets/
│   │   ├── [id].js
│   │   └── [id]/menu.js
│   ├── orders/user/
│   │   └── [userId].js
│   ├── revenue/
│   │   └── [outletName].js
│   └── analytics/
│       └── revenue.js
├── server.js                   # Legacy Express server (local dev)
├── SmartCampusDining_PostgreSQL.sql  # Database schema
├── .env.example                # Environment template
├── vercel.json                 # Vercel configuration
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🔌 Architecture

### Frontend (Vite + React)
- Modern React with hooks and functional components
- Client-side routing with React Router v6
- Tailwind CSS for responsive styling
- Axios for API requests

### Backend (Vercel Serverless Functions)
- Node.js serverless functions in `/api` directory
- Each route is an independent function
- Auto-scaling and pay-per-use
- Optimized for cold starts

### Database (Neon PostgreSQL)
- Fully managed PostgreSQL with connection pooling
- Serverless-friendly architecture
- Automatic scaling and branching

### API Endpoints

| Action | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| Health check | GET | `/api/health` | Check API and DB status |
| User signup | POST | `/api/auth/signup` | Register new user |
| User login | POST | `/api/auth/login` | Authenticate user |
| Get outlets | GET | `/api/outlets` | Fetch all outlets |
| Get outlet by ID | GET | `/api/outlets/[id]` | Fetch specific outlet |
| Get menu by outlet | GET | `/api/outlets/[id]/menu` | Get menu items by outlet |
| Get all menu items | GET | `/api/menu` | Fetch all menu items |
| Add menu item | POST | `/api/menu` | Create new menu item (admin) |
| Place order | POST | `/api/orders` | Create new order |
| Get user orders | GET | `/api/orders/user/[userId]` | Fetch order history |
| Process payment | POST | `/api/payments` | Process order payment |
| Get outlet revenue | GET | `/api/revenue/[outletName]` | Fetch outlet revenue (admin) |
| Get analytics | GET | `/api/analytics/revenue` | Fetch revenue analytics (admin) |
| Make payment | POST | `/api/payment` | Process payment |
| Get revenue | GET | `/api/revenue/:outletName` | Outlet revenue (admin) |

### Connecting to Real Backend

1. Update `API_BASE_URL` in `src/services/api.js`:
   ```javascript
## 🚀 Deployment

### Quick Deploy to Vercel

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Deploy to Vercel"
   git push origin main
   ```

2. **Import in Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Connect your GitHub repository
   - Vercel auto-detects Vite configuration

3. **Add Environment Variables**
   In Vercel Dashboard → Settings → Environment Variables, add:
   ```
   DATABASE_URL=postgresql://user:pass@host/db?sslmode=require
   JWT_SECRET=your-secret-key-min-32-chars
   NODE_ENV=production
   VITE_USE_REAL_API=true
   VITE_API_BASE_URL=/api
   ```

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app is live! 🎉

**📖 Detailed deployment guide**: See [VERCEL_SERVERLESS_SETUP.md](./VERCEL_SERVERLESS_SETUP.md)

### Local Development

1. **Clone and install**
   ```bash
   git clone <repo-url>
   cd smart-campus-dining
   npm install
   ```

2. **Setup environment**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

3. **Run database migrations**
   - Execute `SmartCampusDining_PostgreSQL.sql` in your Neon SQL Editor

4. **Start development servers**
   ```bash
   # Terminal 1: Backend (Express for local dev)
   npm run server:dev

   # Terminal 2: Frontend (Vite)
   npm run client:dev
   ```

5. **Open browser**
   ```
   http://localhost:3000 (or auto-assigned port)
   ```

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
