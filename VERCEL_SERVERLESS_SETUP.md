# Vercel Serverless Deployment - Complete Guide

## ✅ What Was Fixed

### 1. Removed Invalid Runtime Configuration
- **Problem**: `vercel.json` had invalid `runtime: "nodejs18.x"` causing build error
- **Solution**: Removed the `functions` block and updated to use Vercel's automatic runtime detection

### 2. Converted Express Server to Serverless Functions
- **Problem**: `server.js` was a long-running Express server incompatible with Vercel's serverless architecture
- **Solution**: Split all routes into individual serverless functions under `/api` directory

### 3. New Serverless Function Structure

```
api/
├── _db.js                          # Shared database connection pool
├── health.js                       # GET /api/health
├── outlets.js                      # GET /api/outlets
├── menu.js                         # GET/POST /api/menu
├── orders.js                       # POST /api/orders
├── payments.js                     # POST /api/payments
├── auth/
│   ├── login.js                    # POST /api/auth/login
│   └── signup.js                   # POST /api/auth/signup
├── outlets/
│   ├── [id].js                     # GET /api/outlets/[id]?id=1
│   └── [id]/
│       └── menu.js                 # GET /api/outlets/[id]/menu?id=1
├── orders/
│   └── user/
│       └── [userId].js             # GET /api/orders/user/[userId]?userId=1
├── revenue/
│   └── [outletName].js             # GET /api/revenue/[outletName]?outletName=Nescafe
└── analytics/
    └── revenue.js                  # GET /api/analytics/revenue
```

### 4. Updated API Client Routes
Modified `src/services/api.js` to use query parameters for dynamic routes:
- `/outlets/1` → `/outlets/1?id=1`
- `/outlets/1/menu` → `/outlets/1/menu?id=1`
- `/orders/user/1` → `/orders/user/1?userId=1`
- `/revenue/Nescafe` → `/revenue/Nescafe?outletName=Nescafe`

## 🚀 Deployment Steps

### Step 1: Push Code to GitHub
```bash
git add .
git commit -m "Convert to Vercel serverless architecture"
git push origin main
```

### Step 2: Configure Environment Variables in Vercel

Go to your Vercel project → **Settings** → **Environment Variables** and add:

| Key | Value | Environment |
|-----|-------|-------------|
| `DATABASE_URL` | Your Neon connection string | All |
| `PGHOST` | Your Neon host | All |
| `PGDATABASE` | Your database name | All |
| `PGUSER` | Your database user | All |
| `PGPASSWORD` | Your database password | All |
| `POSTGRES_URL` | Your Neon connection string | All |
| `JWT_SECRET` | Strong secret (32+ chars) | All |
| `NODE_ENV` | `production` | Production |
| `VITE_USE_REAL_API` | `true` | All |
| `VITE_API_BASE_URL` | `/api` | Production |

**Important**: For "All" environment, check all three: Production, Preview, Development

### Step 3: Deploy
1. Import your GitHub repository in Vercel (if not already connected)
2. Vercel will auto-detect Vite configuration
3. Build command: `npm run build` (auto-detected)
4. Output directory: `dist` (auto-detected)
5. Click **Deploy**

### Step 4: Verify Deployment
After deployment, test these endpoints:

```bash
# Health check
curl https://your-app.vercel.app/api/health

# Get outlets
curl https://your-app.vercel.app/api/outlets

# Test signup
curl -X POST https://your-app.vercel.app/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"pass123","mobile_no":"1234567890"}'
```

## 🔧 Database Schema Setup

**IMPORTANT**: Ensure your Neon database has all tables created.

1. Go to Neon Console → SQL Editor
2. Copy contents of `SmartCampusDining_PostgreSQL.sql`
3. Execute the SQL to create all tables
4. Verify tables exist: `users`, `outlets`, `menu_items`, `orders`, `ordered_items`, `payments`

## 📝 Key Differences from Express Server

### Express (Old)
```javascript
app.get('/api/outlets/:id', async (req, res) => {
  const { id } = req.params;
  // ...
});
```

### Serverless (New)
```javascript
export default async function handler(req, res) {
  const { id } = req.query;  // From query params
  // ...
}
```

### Database Connection
- **Old**: Single persistent pool in `server.js`
- **New**: Shared pool in `api/_db.js` with serverless-optimized settings:
  - `max: 1` connection per function
  - Short timeout durations
  - Connection reuse across invocations

## 🎯 Benefits of Serverless Architecture

1. **Auto-scaling**: Handles traffic spikes automatically
2. **Pay-per-use**: No cost when idle
3. **Global CDN**: Frontend assets cached worldwide
4. **Zero maintenance**: No server management
5. **Instant deployments**: Push to deploy

## ⚠️ Important Notes

- **Cold starts**: First request may be slower (~1-2s)
- **Connection pooling**: Each function maintains its own connection
- **Timeouts**: Vercel free tier has 10s timeout per function
- **CORS**: Already configured in each serverless function

## 🧪 Local Testing

The old `server.js` still works for local development:

```bash
# Terminal 1: Backend
npm run server:dev

# Terminal 2: Frontend
npm run client:dev
```

For production, only the serverless functions in `/api` are used.

## 📊 Monitoring

Check deployment logs in Vercel Dashboard:
- **Functions** tab: View function invocations
- **Logs** tab: Real-time serverless function logs
- **Analytics** tab: Performance metrics

## 🔐 Security Checklist

- ✅ Environment variables set in Vercel (not in code)
- ✅ JWT_SECRET is strong (32+ characters)
- ✅ Database credentials secured
- ✅ CORS configured properly
- ✅ Password hashing with bcrypt
- ✅ SQL injection protection via parameterized queries

## 🐛 Troubleshooting

### Build fails with module errors
- Ensure all dependencies in `package.json`
- Run `npm install` locally to verify

### Database connection fails
- Check DATABASE_URL is correct in Vercel env vars
- Verify Neon database is active
- Test connection string locally

### API returns 404
- Check function file names match routes
- Verify `vercel.json` rewrites configuration
- Check Vercel function logs for errors

### CORS errors
- Verify CORS headers in serverless functions
- Check browser dev tools Network tab
- Ensure credentials are properly set

## 📧 Support

If issues persist:
1. Check Vercel function logs
2. Review browser console errors
3. Test API endpoints directly with curl
4. Verify database tables exist in Neon

---

**Status**: ✅ Ready for deployment
**Last Updated**: November 13, 2025
