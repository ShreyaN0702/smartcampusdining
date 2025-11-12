# 🗄️ Running SmartCampusDining Database

This guide will help you set up and run the MySQL database for your Smart Campus Dining project.

## 📋 Prerequisites

You need MySQL Server installed on your system. Choose one of the options below:

---

## ✅ Option 1: Install MySQL Server (Recommended for Windows)

### Step 1: Download MySQL
1. Go to [MySQL Downloads](https://dev.mysql.com/downloads/installer/)
2. Download **MySQL Installer for Windows** (mysql-installer-community)
3. Choose the **Full** or **Developer Default** setup

### Step 2: Install MySQL
1. Run the installer
2. Choose **Developer Default** configuration
3. Click **Next** through the setup
4. Set a **root password** (remember this!)
5. Complete the installation

### Step 3: Add MySQL to PATH (if not automatic)
1. Open **System Environment Variables**
2. Edit **Path** variable
3. Add: `C:\Program Files\MySQL\MySQL Server 8.x\bin`
4. Click OK and restart terminal

### Step 4: Verify Installation
Open a new terminal and run:
```powershell
mysql --version
```

You should see something like: `mysql Ver 8.x.x`

---

## 🚀 Option 2: Quick Setup with XAMPP (Easiest)

### Step 1: Download XAMPP
1. Go to [XAMPP Downloads](https://www.apachefriends.org/download.html)
2. Download for Windows
3. Install XAMPP (default settings)

### Step 2: Start MySQL
1. Open **XAMPP Control Panel**
2. Click **Start** next to MySQL
3. MySQL will run on port 3306

### Step 3: Access MySQL
```powershell
cd C:\xampp\mysql\bin
.\mysql.exe -u root -p
```
(Default password is empty, just press Enter)

---

## 🐳 Option 3: Docker (For Advanced Users)

### Step 1: Install Docker Desktop
1. Download from [Docker Desktop](https://www.docker.com/products/docker-desktop)
2. Install and restart your computer

### Step 2: Run MySQL Container
```powershell
docker run --name campus-dining-db -e MYSQL_ROOT_PASSWORD=password -p 3306:3306 -d mysql:8.0
```

### Step 3: Connect to MySQL
```powershell
docker exec -it campus-dining-db mysql -uroot -ppassword
```

---

## 📊 Running Your SQL File

Once MySQL is installed and running, execute these commands:

### Method 1: Command Line (All Options)
```powershell
# Navigate to your project directory
cd C:\Users\shrey\OneDrive\Desktop\project-dbms

# Run the SQL file
mysql -u root -p < SmartCampusDining.sql

# Enter your MySQL root password when prompted
```

### Method 2: MySQL Workbench (Visual)
1. Open **MySQL Workbench**
2. Connect to your local MySQL server
3. Go to **File → Run SQL Script**
4. Select `SmartCampusDining.sql`
5. Click **Run**

### Method 3: Command Line Interactive
```powershell
# Login to MySQL
mysql -u root -p

# Then inside MySQL prompt:
SOURCE C:/Users/shrey/OneDrive/Desktop/project-dbms/SmartCampusDining.sql;
```

---

## ✔️ Verify Database Creation

After running the SQL file, verify everything was created:

```sql
-- Show all databases
SHOW DATABASES;

-- Use the database
USE SmartCampusDining;

-- Show all tables
SHOW TABLES;

-- You should see:
-- +-----------------------------+
-- | Tables_in_SmartCampusDining |
-- +-----------------------------+
-- | MENU_ITEMS                  |
-- | ORDER                       |
-- | ORDERED_ITEMS               |
-- | OUTLET                      |
-- | PAYMENT                     |
-- | USER                        |
-- +-----------------------------+

-- Check sample data
SELECT * FROM OUTLET;
SELECT * FROM USER;
SELECT COUNT(*) FROM MENU_ITEMS;
```

---

## 🔗 Connecting Frontend to Database

Once your database is running, you'll need a backend API (Node.js/Express or Flask) to connect it to your React frontend.

### Quick Node.js Backend Example

Create `backend/server.js`:
```javascript
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'your_password',
  database: 'SmartCampusDining'
});

db.connect((err) => {
  if (err) throw err;
  console.log('MySQL Connected!');
});

// Example API endpoint
app.get('/api/outlets', (req, res) => {
  db.query('SELECT * FROM OUTLET', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

app.listen(5000, () => {
  console.log('Backend running on port 5000');
});
```

---

## 🐛 Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"
- Check your password
- Try: `mysql -u root -p` and enter password

### Error: "Can't connect to MySQL server"
- Make sure MySQL service is running
- Check Task Manager or Services
- For XAMPP: Start MySQL in Control Panel

### Error: "Table already exists"
- The SQL file drops the database first, so run it fresh
- Or manually: `DROP DATABASE SmartCampusDining;`

### Port 3306 already in use
- Another MySQL instance is running
- Stop other instances or change port

---

## 📝 Quick Reference Commands

```powershell
# Start MySQL service (if installed as service)
net start MySQL80

# Stop MySQL service
net stop MySQL80

# Login to MySQL
mysql -u root -p

# Exit MySQL
exit;

# Show running MySQL processes
tasklist | findstr mysql
```

---

## 🎯 Next Steps

1. ✅ Install MySQL using one of the options above
2. ✅ Run `SmartCampusDining.sql` to create database
3. ✅ Verify tables and data are created
4. 🔄 Build a Node.js/Flask backend API
5. 🔗 Connect your React frontend to the backend
6. 🚀 Test the full application!

---

## 💡 Recommended Path for Your Project

**For College Submission:**
- Use **XAMPP** (easiest, includes phpMyAdmin for visual management)
- Run the SQL file via command line or phpMyAdmin
- Build a simple Node.js Express backend
- Connect to your existing React frontend

**Need help with the backend?** Let me know and I can generate the complete backend code for you!

---

**Made with 💚 for your DBMS Project | 2025**
