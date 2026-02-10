# Quick Start Guide - Order Placement System

## 🚀 Complete Step-by-Step Instructions

Follow these steps **exactly** to run your system:

---

## ✅ Step 1: Start PostgreSQL Database

```bash
# Check if PostgreSQL is running
brew services list | grep postgresql

# If not running, start it
brew services start postgresql@14

# Verify database exists
psql -l | grep order_placement_db

# If database doesn't exist, create it
psql postgres -c "CREATE DATABASE order_placement_db;"
psql -d order_placement_db -f database-tier/schema.sql
```

---

## ✅ Step 2: Start Backend with IBM Liberty

### Option A: Using the Startup Script (Easiest)

```bash
# Make sure you're in the project root directory
cd /Users/amitesh/Desktop/order-placement-system

# Run the Liberty startup script
./start-liberty.sh
```

### Option B: Manual Start

```bash
# Navigate to backend directory
cd /Users/amitesh/Desktop/order-placement-system/backend-tier

# Start Liberty (Maven will download it automatically)
mvn liberty:dev
```

**Wait for this message:**
```
[INFO] CWWKF0011I: The orderPlacementServer server is ready to run a smarter planet.
```

**Backend is now running at:** `http://localhost:9080/order-placement-backend/api/orders`

**Keep this terminal open!** Liberty is running here.

---

## ✅ Step 3: Start Frontend (New Terminal)

Open a **NEW terminal window** and run:

```bash
# Navigate to frontend directory
cd /Users/amitesh/Desktop/order-placement-system/frontend-tier

# Copy the Liberty configuration
cp .env.liberty .env

# Install dependencies (if not already done)
npm install

# Start the frontend
npm start
```

**Frontend will open at:** `http://localhost:3000`

---

## 🎉 Step 4: Test the Application

### Test 1: Check Backend API
In a new terminal:
```bash
curl http://localhost:9080/order-placement-backend/api/orders
```

Should return JSON array of orders.

### Test 2: Use the Web Interface
1. Browser should open automatically to `http://localhost:3000`
2. Fill out the order form:
   - Customer Name: Test User
   - Customer Email: test@example.com
   - Product Name: Test Product
   - Quantity: 1
   - Unit Price: 1000
   - Delivery Address: 123 Test St
   - Phone Number: 9876543210
3. Click "Create Order"
4. Order should appear in the list below

### Test 3: Update Order Status
1. Find an order in the list
2. Click the status dropdown
3. Change status (e.g., PENDING → CONFIRMED)
4. Status updates immediately

### Test 4: Delete Order
1. Click the 🗑️ icon next to an order
2. Confirm deletion
3. Order disappears from list

---

## 🛑 Stopping the Application

### Stop Frontend:
In the terminal running `npm start`, press:
```
Ctrl + C
```

### Stop Liberty:
In the terminal running `mvn liberty:dev`, press:
```
Ctrl + C
```

Or from another terminal:
```bash
cd backend-tier
mvn liberty:stop
```

---

## 🔧 Troubleshooting

### Issue: "Invalid options object" error when starting frontend

**Solution:**
```bash
cd frontend-tier

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install

# Try starting again
npm start
```

### Issue: Port 9080 already in use

**Solution:**
```bash
# Find what's using port 9080
lsof -i :9080

# Kill the process
kill -9 <PID>

# Try starting Liberty again
cd backend-tier
mvn liberty:dev
```

### Issue: Frontend can't connect to backend

**Solution:**
```bash
# 1. Verify backend is running
curl http://localhost:9080/order-placement-backend/api/orders

# 2. Check .env file
cat frontend-tier/.env
# Should show: REACT_APP_API_URL=http://localhost:9080/order-placement-backend/api/orders

# 3. If wrong, copy the correct config
cd frontend-tier
cp .env.liberty .env

# 4. Restart frontend
npm start
```

### Issue: Database connection error

**Solution:**
```bash
# Check PostgreSQL is running
brew services list | grep postgresql

# If not running
brew services start postgresql@14

# Test database connection
psql -d order_placement_db -c "SELECT COUNT(*) FROM orders;"

# If database doesn't exist
psql postgres -c "CREATE DATABASE order_placement_db;"
psql -d order_placement_db -f database-tier/schema.sql
```

---

## 📊 System Architecture

Your system has **3 separate tiers**:

```
┌─────────────────────────────────────────┐
│  TIER 3: Frontend (React)               │
│  Port: 3000                             │
│  NO servlets here ✅                    │
└──────────────┬──────────────────────────┘
               │ HTTP/REST
┌──────────────▼──────────────────────────┐
│  TIER 2: Backend (Java Servlets)        │
│  Port: 9080 (Liberty) or 8080 (Tomcat) │
│  Servlets ONLY here ✅                  │
└──────────────┬──────────────────────────┘
               │ JDBC
┌──────────────▼──────────────────────────┐
│  TIER 1: Database (PostgreSQL)          │
│  Port: 5432                             │
│  NO servlets here ✅                    │
└─────────────────────────────────────────┘
```

---

## 🎯 Quick Commands Summary

```bash
# Start everything (3 separate terminals)

# Terminal 1: Database (usually already running)
brew services start postgresql@14

# Terminal 2: Backend
cd backend-tier
mvn liberty:dev

# Terminal 3: Frontend
cd frontend-tier
cp .env.liberty .env
npm start
```

---

## 📝 Alternative: Using Tomcat Instead of Liberty

If you prefer Tomcat:

```bash
# Terminal 1: Backend with Tomcat
cp backend-tier/target/order-placement-backend.war $CATALINA_HOME/webapps/
$CATALINA_HOME/bin/startup.sh

# Terminal 2: Frontend
cd frontend-tier
cp .env.tomcat .env
npm start
```

**Note:** Tomcat uses port 8080, Liberty uses port 9080

---

## ✅ Verification Checklist

Before presenting to your manager:

- [ ] PostgreSQL is running
- [ ] Backend starts without errors
- [ ] Backend API responds: `curl http://localhost:9080/order-placement-backend/api/orders`
- [ ] Frontend starts without errors
- [ ] Can create orders through UI
- [ ] Can view orders in list
- [ ] Can update order status
- [ ] Can delete orders
- [ ] All 3 tiers are separate
- [ ] Servlets are ONLY in backend tier

---

## 🆘 Still Having Issues?

1. **Check all services are running:**
   ```bash
   # PostgreSQL
   brew services list | grep postgresql
   
   # Liberty (check terminal output)
   # Should see: "server is ready to run a smarter planet"
   
   # Frontend (check terminal output)
   # Should see: "webpack compiled successfully"
   ```

2. **Check logs:**
   - Backend: Check terminal running `mvn liberty:dev`
   - Frontend: Check terminal running `npm start`
   - Browser: Open Developer Tools (F12) → Console tab

3. **Restart everything:**
   ```bash
   # Stop all services (Ctrl+C in each terminal)
   
   # Start fresh
   brew services restart postgresql@14
   cd backend-tier && mvn liberty:dev
   # (new terminal) cd frontend-tier && npm start
   ```

---

**Your system is ready! Follow these steps and it will work perfectly.** 🎉