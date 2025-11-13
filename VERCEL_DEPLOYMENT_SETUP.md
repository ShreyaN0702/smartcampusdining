# 🚀 VERCEL DEPLOYMENT GUIDE - Environment Variables Setup

## 📋 **WHAT YOU NEED FROM YOUR NEON DASHBOARD**

Go to your Neon Dashboard: https://console.neon.tech
Navigate to your project → **Connection Details**

You need to collect these values:

### 1️⃣ **From Connection String:**
```
postgresql://[USERNAME]:[PASSWORD]@[HOST]/[DATABASE]?sslmode=require
```

Example:
```
postgresql://neondb_owner:npg_abc123xyz@ep-cool-morning-12345.us-east-1.aws.neon.tech/neondb?sslmode=require
```

Extract these parts:
- **USERNAME** (PGUSER): `neondb_owner`
- **PASSWORD** (PGPASSWORD): `npg_abc123xyz`
- **HOST** (PGHOST_UNPOOLED): `ep-cool-morning-12345.us-east-1.aws.neon.tech`
- **DATABASE** (PGDATABASE): `neondb`

### 2️⃣ **Project ID:**
Find in Neon Dashboard → Project Settings → General
- **NEON_PROJECT_ID**: Something like `late-brook-12345`

---

## 🔧 **COPY THIS TO VERCEL**

### **Step 1: Go to Vercel Dashboard**
1. Open https://vercel.com
2. Go to your project
3. Click **Settings** → **Environment Variables**

### **Step 2: Add Each Variable**

For **ALL ENVIRONMENTS** (Production, Preview, Development), add these:

| **Variable Name** | **Value** | **Example** |
|------------------|-----------|-------------|
| `DATABASE_URL` | `postgresql://[USER]:[PASS]@[HOST]/[DB]?sslmode=require` | See your Neon connection string |
| `POSTGRES_URL_NO_SSL` | `postgresql://[USER]:[PASS]@[HOST]/[DB]` | Same as above WITHOUT `?sslmode=require` |
| `POSTGRES_DATABASE` | Your database name | `neondb` |
| `POSTGRES_HOST` | Your Neon host | `ep-cool-morning-12345.us-east-1.aws.neon.tech` |
| `POSTGRES_USER` | Your database user | `neondb_owner` |
| `PGDATABASE` | Same as POSTGRES_DATABASE | `neondb` |
| `PGHOST_UNPOOLED` | Same as POSTGRES_HOST | `ep-cool-morning-12345.us-east-1.aws.neon.tech` |
| `PGUSER` | Same as POSTGRES_USER | `neondb_owner` |
| `PGPASSWORD` | Your database password | `npg_abc123xyz` |
| `NEON_PROJECT_ID` | Your Neon project ID | `late-brook-12345` |
| `JWT_SECRET` | Create a random 32+ char string | `mysuper-secret-jwt-key-12345678` |
| `NODE_ENV` | Set to `production` | `production` |
| `VITE_API_BASE_URL` | Set to `/api` | `/api` |
| `VITE_USE_REAL_API` | Set to `true` | `true` |

---

## 📝 **QUICK COPY-PASTE FORMAT FOR VERCEL**

Click "Add New" for each variable and paste:

```bash
# Database Connection
DATABASE_URL=postgresql://neondb_owner:YOUR_PASSWORD@YOUR_HOST.neon.tech/neondb?sslmode=require

POSTGRES_URL_NO_SSL=postgresql://neondb_owner:YOUR_PASSWORD@YOUR_HOST.neon.tech/neondb

# Database Details
POSTGRES_DATABASE=neondb
POSTGRES_HOST=YOUR_HOST.neon.tech
POSTGRES_USER=neondb_owner
PGDATABASE=neondb
PGHOST_UNPOOLED=YOUR_HOST.neon.tech
PGUSER=neondb_owner
PGPASSWORD=YOUR_PASSWORD

# Project Settings
NEON_PROJECT_ID=YOUR_PROJECT_ID
JWT_SECRET=your-super-secret-jwt-key-min-32-characters
NODE_ENV=production

# Frontend Config
VITE_API_BASE_URL=/api
VITE_USE_REAL_API=true
```

**IMPORTANT:** Replace `YOUR_PASSWORD`, `YOUR_HOST`, and `YOUR_PROJECT_ID` with your actual values from Neon!

---

## ✅ **CHECKLIST - WHAT YOU NEED TO DO**

### **Before Deployment:**

- [ ] **Get Neon Connection String**
  - Go to Neon Dashboard
  - Copy full connection string
  - Extract: username, password, host, database name

- [ ] **Get Neon Project ID**
  - Find in Project Settings

- [ ] **Generate JWT Secret**
  - Create a random string (min 32 characters)
  - Example: `smartcampus-jwt-secret-2024-production`

### **In Vercel Dashboard:**

- [ ] **Add all 14 environment variables** (listed above)
- [ ] **Select "All Environments"** for each variable
- [ ] **Save each variable** after adding

### **Database Setup:**

- [ ] **Run SQL Schema in Neon**
  - Go to Neon → SQL Editor
  - Copy contents of `SmartCampusDining_PostgreSQL.sql`
  - Paste and execute

### **Deploy:**

- [ ] **Connect GitHub repo to Vercel**
- [ ] **Trigger deployment**
- [ ] **Check deployment logs** for any errors

---

## 🎯 **YOUR ACTION ITEMS:**

1. **Open your Neon Dashboard** and copy your connection details
2. **Fill in this template** with YOUR actual values:

```
USERNAME: ___________________
PASSWORD: ___________________
HOST: ___________________
DATABASE: ___________________
PROJECT_ID: ___________________
```

3. **Go to Vercel** → Your Project → Settings → Environment Variables
4. **Add all 14 variables** one by one using the values above
5. **Redeploy** your project

---

## 🆘 **NEED HELP?**

If you get stuck, send me:
1. Your Neon connection string (I'll parse it for you)
2. Screenshot of any Vercel errors

I'll help you fill in the exact values!
