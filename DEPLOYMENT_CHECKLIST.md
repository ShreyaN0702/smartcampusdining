# ✅ Vercel Deployment Checklist

Follow these steps in order to successfully deploy your Smart Campus Dining app to Vercel.

## 📋 Pre-Deployment

- [ ] **Database Schema Created**
  - Go to Neon Console → SQL Editor
  - Execute `SmartCampusDining_PostgreSQL.sql`
  - Verify tables exist: `users`, `outlets`, `menu_items`, `orders`, `ordered_items`, `payments`

- [ ] **Environment Variables Ready**
  - Have your Neon connection string ready
  - Generate a strong JWT secret (32+ characters)
  - Copy values from `.env.production` file

- [ ] **Code Pushed to GitHub**
  ```bash
  git add .
  git commit -m "Ready for Vercel deployment"
  git push origin main
  ```

## 🚀 Vercel Setup

- [ ] **Import Repository**
  - Log in to [vercel.com](https://vercel.com)
  - Click "New Project"
  - Import your GitHub repository
  - Vercel will auto-detect Vite framework

- [ ] **Configure Build Settings** (Usually auto-detected)
  - Framework Preset: **Vite**
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Install Command: `npm install`

## 🔐 Environment Variables

- [ ] **Add Environment Variables**
  Go to Project Settings → Environment Variables and add:

  | Variable Name | Example Value | Environment |
  |---------------|---------------|-------------|
  | `DATABASE_URL` | `postgresql://user:pass@...neon.tech/db?sslmode=require` | All |
  | `PGHOST` | `ep-example-123.us-east-1.aws.neon.tech` | All |
  | `PGDATABASE` | `smartcampusdining` | All |
  | `PGUSER` | `your-username` | All |
  | `PGPASSWORD` | `your-password` | All |
  | `JWT_SECRET` | `your-very-strong-secret-key-min-32-characters` | All |
  | `NODE_ENV` | `production` | Production |
  | `VITE_USE_REAL_API` | `true` | All |
  | `VITE_API_BASE_URL` | `/api` | Production |

  **Important**: Select "All Environments" (Production, Preview, Development) for each variable

## 🎯 Deploy

- [ ] **Trigger Deployment**
  - Click "Deploy" button
  - Wait for build to complete (2-3 minutes)
  - Check build logs for any errors

- [ ] **Verify Deployment**
  - Click the deployment URL
  - Test health endpoint: `https://your-app.vercel.app/api/health`
  - Should return JSON with `"status": "healthy"`

## 🧪 Testing

- [ ] **Test Authentication**
  - Go to Signup page
  - Create a new account
  - Verify user is created in Neon database
  - Test login with created account

- [ ] **Test Outlet Browsing**
  - Click on any outlet
  - Verify menu items load
  - Check that prices and details display correctly

- [ ] **Test Order Flow**
  - Add items to cart
  - Select pickup slot
  - Choose payment method
  - Place order
  - Verify order appears in "My Orders"
  - Check order exists in Neon `orders` table

- [ ] **Check Database Persistence**
  - Go to Neon Console → Tables
  - Verify new user exists in `users` table
  - Verify order exists in `orders` table
  - Check `ordered_items` and `payments` tables

## 🐛 Troubleshooting

If something goes wrong:

### Build Fails
- [ ] Check Vercel build logs for error messages
- [ ] Verify all dependencies are in `package.json`
- [ ] Ensure `vercel.json` is correctly formatted

### API Errors (404)
- [ ] Check Vercel Functions tab for deployed serverless functions
- [ ] Verify `/api` directory structure matches expected routes
- [ ] Check function logs for runtime errors

### Database Connection Fails
- [ ] Verify `DATABASE_URL` is correct in Vercel env vars
- [ ] Check Neon database is active (not sleeping)
- [ ] Test connection string locally first
- [ ] Ensure connection string includes `?sslmode=require`

### CORS Errors
- [ ] Verify CORS headers in serverless functions
- [ ] Check browser console Network tab for details
- [ ] Ensure `Access-Control-Allow-Origin: *` is set

### Empty Response / Blank Pages
- [ ] Check browser console for JavaScript errors
- [ ] Verify API endpoints return valid JSON
- [ ] Test endpoints directly with curl/Postman

## 📊 Post-Deployment

- [ ] **Monitor Performance**
  - Go to Vercel Dashboard → Analytics
  - Check function invocation counts
  - Monitor response times

- [ ] **Set Up Domain (Optional)**
  - Go to Project Settings → Domains
  - Add custom domain
  - Update DNS records

- [ ] **Enable Analytics (Optional)**
  - Go to Project Settings → Analytics
  - Enable Web Analytics
  - Track page views and performance

## 🎉 Success Criteria

Your deployment is successful when:
- ✅ Build completes without errors
- ✅ `/api/health` returns healthy status
- ✅ Signup creates user in database
- ✅ Login returns JWT token
- ✅ Outlets and menu items load
- ✅ Orders persist to database
- ✅ "My Orders" shows placed orders

## 📧 Support Resources

- **Vercel Documentation**: https://vercel.com/docs
- **Neon Documentation**: https://neon.tech/docs
- **Project Guide**: See `VERCEL_SERVERLESS_SETUP.md`
- **Database Setup**: See `DATABASE_SETUP_GUIDE.md`

---

**Last Updated**: November 13, 2025  
**Status**: Ready for deployment ✅
