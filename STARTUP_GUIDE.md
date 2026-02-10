# Complete Startup Guide - Order Placement System

This guide will help you start all 3 tiers of the application step by step.

---

## ✅ Step 1: Verify PostgreSQL is Running

PostgreSQL should already be running. Let's verify:

```bash
# Check if PostgreSQL is running
brew services list | grep postgresql

# Should show: postgresql@14  started
```

If not running, start it:
```bash
brew services start postgresql@14
```

---

## ✅ Step 2: Set Up Database (One-time setup)

### Check if database exists:
```bash
psql -l | grep order_placement_db
```

### If database doesn't exist, create it:
```bash
# Connect to PostgreSQL
psql postgres

# In psql prompt, run:
CREATE DATABASE order_placement_db;

# Exit psql
\q
```

### Load the schema:
```bash
cd /Users/amitesh/Desktop/order-placement-system

# Run schema file
psql -d order_placement_db -f database-tier/schema.sql
```

### Verify database setup:
```bash
# Check tables
psql -d order_placement_db -c "\dt"

# Should show: orders table

# Check sample data
psql -d order_placement_db -c "SELECT * FROM orders;"

# Should show 2 sample orders
```

**✅ Database is ready!**

---

## ✅ Step 3: Configure Backend Database Connection

Before building the backend, update the database password:

```bash
cd /Users/amitesh/Desktop/order-placement-system/backend-tier

# Open the database connection file
code src/main/java/com/orderplacement/dao/DatabaseConnection.java

# Or use nano:
nano src/main/java/com/orderplacement/dao/DatabaseConnection.java
```

**Update this line:**
```java
private static final String DB_PASSWORD = "postgres"; // Change to your password
```

If you haven't set a password, you can set one:
```bash
psql postgres -c "ALTER USER postgres WITH PASSWORD 'postgres';"
```

---

## ✅ Step 4: Build Backend

```bash
cd /Users/amitesh/Desktop/order-placement-system/backend-tier

# Clean and build
mvn clean package

# This will:
# 1. Download dependencies (first time only)
# 2. Compile Java code
# 3. Create WAR file

# Wait for: [INFO] BUILD SUCCESS
```

**Expected output:**
```
[INFO] BUILD SUCCESS
[INFO] Total time: 30.123 s
```

**WAR file location:** `target/order-placement-backend.war`

---

## ✅ Step 5: Deploy Backend to Tomcat

### Check if Tomcat is installed:
```bash
echo $CATALINA_HOME
# Should show: /opt/homebrew/opt/tomcat@9/libexec
```

### If not set, set it:
```bash
export CATALINA_HOME=/opt/homebrew/opt/tomcat@9/libexec
# Or add to ~/.zshrc for permanent
```

### Deploy the WAR file:
```bash
# Copy WAR to Tomcat webapps
cp target/order-placement-backend.war $CATALINA_HOME/webapps/

# Start Tomcat
$CATALINA_HOME/bin/startup.sh
```

**Expected output:**
```
Using CATALINA_BASE:   /opt/homebrew/opt/tomcat@9/libexec
Using CATALINA_HOME:   /opt/homebrew/opt/tomcat@9/libexec
Tomcat started.
```

### Wait 10-15 seconds for deployment, then verify:
```bash
# Check if backend is running
curl http://localhost:8080/order-placement-backend/api/orders

# Should return JSON array of orders
```

**✅ Backend is running!**

---

## ✅ Step 6: Start Frontend

```bash
cd /Users/amitesh/Desktop/order-placement-system/frontend-tier

# Start development server
npm start
```

**Expected output:**
```
Compiled successfully!

You can now view order-placement-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000

webpack compiled successfully
```

**✅ Frontend is running!**

---

## 🎉 Step 7: Access the Application

### Open your browser and go to:
```
http://localhost:3000
```

### You should see:
- **Header:** "📦 Order Placement System"
- **3-Tier Architecture diagram** showing: Frontend → Backend → Database
- **Order Form** with fields for customer details
- **Order List** showing existing orders

---

## 🧪 Step 8: Test the Application

### Test 1: View Existing Orders
- You should see 2 sample orders in the list
- Orders show: John Doe and Jane Smith

### Test 2: Create a New Order
1. Fill out the form:
   - **Customer Name:** Test User
   - **Customer Email:** test@example.com
   - **Product Name:** Test Product
   - **Quantity:** 1
   - **Unit Price:** 1000
   - **Delivery Address:** 123 Test Street
   - **Phone Number:** 9876543210

2. Click **"Create Order"** button

3. You should see:
   - Success message: "Order created successfully! Order ID: X"
   - New order appears in the list below
   - Form resets

### Test 3: Update Order Status
1. Find an order in the list
2. Click the status dropdown
3. Change status (e.g., PENDING → CONFIRMED)
4. Status updates immediately

### Test 4: Delete an Order
1. Click the 🗑️ (trash) icon next to an order
2. Confirm deletion
3. Order disappears from list

### Test 5: Verify in Database
```bash
# Check database for new orders
psql -d order_placement_db -c "SELECT order_id, customer_name, product_name, order_status FROM orders ORDER BY order_date DESC LIMIT 5;"
```

---

## 🔍 Troubleshooting

### Issue: Backend not responding
```bash
# Check Tomcat logs
tail -f $CATALINA_HOME/logs/catalina.out

# Check if Tomcat is running
curl http://localhost:8080

# Restart Tomcat
$CATALINA_HOME/bin/shutdown.sh
$CATALINA_HOME/bin/startup.sh
```

### Issue: Frontend can't connect to backend
```bash
# Verify backend is accessible
curl http://localhost:8080/order-placement-backend/api/orders

# Check CORS in browser console (F12)
# Should not see CORS errors
```

### Issue: Database connection failed
```bash
# Check PostgreSQL is running
brew services list | grep postgresql

# Test connection
psql -d order_placement_db -c "SELECT 1;"

# Check credentials in DatabaseConnection.java
```

---

## 🛑 Stopping the Application

### Stop Frontend:
```bash
# In the terminal running npm start, press:
Ctrl + C
```

### Stop Backend (Tomcat):
```bash
$CATALINA_HOME/bin/shutdown.sh
```

### Stop Database (optional):
```bash
brew services stop postgresql@14
```

---

## 🚀 Quick Start Commands (After First Setup)

```bash
# Terminal 1: Start Backend (if not running)
cd /Users/amitesh/Desktop/order-placement-system/backend-tier
$CATALINA_HOME/bin/startup.sh

# Terminal 2: Start Frontend
cd /Users/amitesh/Desktop/order-placement-system/frontend-tier
npm start

# Open browser to: http://localhost:3000
```

---

## 📊 System Status Check

Run this to check all services:

```bash
# Check PostgreSQL
brew services list | grep postgresql

# Check Tomcat
curl -s http://localhost:8080 > /dev/null && echo "✅ Tomcat running" || echo "❌ Tomcat not running"

# Check Backend API
curl -s http://localhost:8080/order-placement-backend/api/orders > /dev/null && echo "✅ Backend API running" || echo "❌ Backend API not running"

# Check Frontend (if running)
curl -s http://localhost:3000 > /dev/null && echo "✅ Frontend running" || echo "❌ Frontend not running"
```

---

## 🎓 Understanding the Flow

When you create an order:

1. **Frontend (React)** - User fills form and clicks submit
   ↓
2. **HTTP POST Request** - Sends JSON data to backend
   ↓
3. **Backend (Servlet)** - Receives request, validates data
   ↓
4. **JDBC** - Backend connects to database
   ↓
5. **Database (PostgreSQL)** - Stores order data
   ↓
6. **Response** - Database → Backend → Frontend
   ↓
7. **UI Update** - Frontend displays new order

---

## 📞 Need Help?

- Check logs in each tier
- Review TROUBLESHOOTING.md in frontend-tier
- Review DEPLOYMENT.md for detailed setup
- Check README.md in each tier directory

---

**You're all set! Follow these steps and your application will be running.** 🎉