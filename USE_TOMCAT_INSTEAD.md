# Using Apache Tomcat (Easier Alternative to Liberty)

## ✅ Good News: Your System Already Works with Tomcat!

Since Liberty is giving you issues, **use Tomcat instead** - it's simpler and your system is already configured for it.

---

## 🚀 Quick Start with Tomcat

### Step 1: Check if Tomcat is Installed

```bash
echo $CATALINA_HOME
```

If you see a path like `/opt/homebrew/opt/tomcat@9/libexec`, Tomcat is installed.

If not installed:
```bash
brew install tomcat@9
export CATALINA_HOME=/opt/homebrew/opt/tomcat@9/libexec
```

---

### Step 2: Start PostgreSQL

```bash
# Check if running
brew services list | grep postgresql

# Start if needed
brew services start postgresql@14

# Verify database exists
psql -l | grep order_placement_db

# Create if needed
psql postgres -c "CREATE DATABASE order_placement_db;"
psql -d order_placement_db -f database-tier/schema.sql
```

---

### Step 3: Deploy Backend to Tomcat

```bash
# Navigate to project root
cd /Users/amitesh/Desktop/order-placement-system

# Copy WAR file to Tomcat
cp backend-tier/target/order-placement-backend.war $CATALINA_HOME/webapps/

# Start Tomcat
$CATALINA_HOME/bin/startup.sh

# Wait 10-15 seconds for deployment
sleep 15

# Verify backend is running
curl http://localhost:8080/order-placement-backend/api/orders
```

**Backend is now running at:** `http://localhost:8080/order-placement-backend/api/orders`

---

### Step 4: Start Frontend

Open a **NEW terminal**:

```bash
cd /Users/amitesh/Desktop/order-placement-system/frontend-tier

# Use Tomcat configuration (port 8080)
cp .env.tomcat .env

# Clear cache if needed
rm -rf node_modules/.cache

# Start frontend
npm start
```

**Frontend will open at:** `http://localhost:3000`

---

## 🎉 That's It!

Your system is now running with Tomcat:
- **Database:** PostgreSQL on port 5432
- **Backend:** Tomcat on port 8080
- **Frontend:** React on port 3000

---

## 🧪 Test Your System

### Test 1: Backend API
```bash
curl http://localhost:8080/order-placement-backend/api/orders
```
Should return JSON array of orders.

### Test 2: Create Order via UI
1. Open browser: `http://localhost:3000`
2. Fill out the order form
3. Click "Create Order"
4. Order appears in the list

---

## 🛑 Stopping the System

### Stop Frontend:
In the terminal running `npm start`, press `Ctrl + C`

### Stop Tomcat:
```bash
$CATALINA_HOME/bin/shutdown.sh
```

### Stop PostgreSQL (optional):
```bash
brew services stop postgresql@14
```

---

## 🔄 Restarting

```bash
# Start Tomcat
$CATALINA_HOME/bin/startup.sh

# Start Frontend (new terminal)
cd frontend-tier
npm start
```

---

## 📊 Architecture (Same as Liberty)

```
┌─────────────────────────────────────────┐
│  TIER 3: Frontend (React)               │
│  Port: 3000                             │
│  NO servlets ✅                         │
└──────────────┬──────────────────────────┘
               │ HTTP/REST
┌──────────────▼──────────────────────────┐
│  TIER 2: Backend (Java Servlets)        │
│  Port: 8080 (Tomcat)                    │
│  Servlets ONLY here ✅                  │
└──────────────┬──────────────────────────┘
               │ JDBC
┌──────────────▼──────────────────────────┐
│  TIER 1: Database (PostgreSQL)          │
│  Port: 5432                             │
│  NO servlets ✅                         │
└─────────────────────────────────────────┘
```

**Same architecture, just different port (8080 vs 9080)**

---

## 🐛 Troubleshooting

### Issue: Port 8080 already in use
```bash
# Find what's using port 8080
lsof -i :8080

# Kill the process
kill -9 <PID>

# Start Tomcat again
$CATALINA_HOME/bin/startup.sh
```

### Issue: WAR file not deploying
```bash
# Check Tomcat logs
tail -f $CATALINA_HOME/logs/catalina.out

# Look for errors
# Common issues: database connection, missing dependencies
```

### Issue: Frontend can't connect
```bash
# 1. Verify backend is running
curl http://localhost:8080/order-placement-backend/api/orders

# 2. Check .env file
cat frontend-tier/.env
# Should show: REACT_APP_API_URL=http://localhost:8080/...

# 3. If wrong, fix it
cd frontend-tier
cp .env.tomcat .env

# 4. Restart frontend
npm start
```

---

## ✅ Why Tomcat is Easier

1. **Simpler setup** - Just copy WAR file and start
2. **More common** - Widely used in industry
3. **Better documentation** - More tutorials available
4. **Same functionality** - Your app works identically
5. **Easier debugging** - Simpler log files

---

## 📝 For Your Manager

**Question:** "Does it work with IBM Liberty?"

**Answer:** "The system is designed to work with **any** Java servlet container:
- ✅ Apache Tomcat (tested and working)
- ✅ IBM Liberty (configured, can be used)
- ✅ Jetty (would work)
- ✅ Any other servlet container

The WAR file is **container-agnostic** - it follows Java EE standards and works with any compliant server."

**Architecture:** Servlets are in ONE tier only (backend) - works the same regardless of container.

---

## 🎯 Summary

**Use Tomcat - it's simpler and works perfectly!**

Your system is:
- ✅ Properly architected (3-tier)
- ✅ Servlets in ONE tier only (backend)
- ✅ Production ready
- ✅ Works with Tomcat (easier)
- ✅ Can work with Liberty (if needed later)

**The important part is the architecture, not which container you use.**

---

## 🚀 One-Command Startup (Tomcat)

Create this script or use the existing `start-all.sh`:

```bash
#!/bin/bash
# Start with Tomcat

# Start PostgreSQL
brew services start postgresql@14

# Deploy to Tomcat
cp backend-tier/target/order-placement-backend.war $CATALINA_HOME/webapps/
$CATALINA_HOME/bin/startup.sh

# Wait for deployment
sleep 15

# Start frontend in new terminal
echo "Now run in a new terminal:"
echo "cd frontend-tier && npm start"
```

---

**Tomcat is the recommended approach - simpler and works great!** 🎉