# 🚀 One-Command Startup Guide

## ✅ Run Everything with ONE Command!

I've created simple scripts that start your entire 3-tier system automatically.

---

## 🎯 Option 1: With Tomcat (Recommended - Simpler)

### Single Command:
```bash
./run-all-tomcat.sh
```

**What it does:**
1. ✅ Starts PostgreSQL database
2. ✅ Creates database if needed
3. ✅ Builds backend WAR file
4. ✅ Deploys to Tomcat
5. ✅ Starts Tomcat server
6. ✅ Configures frontend for Tomcat
7. ✅ Starts React frontend

**Access:**
- Backend: `http://localhost:8080/order-placement-backend/api/orders`
- Frontend: `http://localhost:3000` (opens automatically)

**To stop:** Press `Ctrl + C`

---

## 🎯 Option 2: With Liberty

### Single Command:
```bash
./run-all-liberty.sh
```

**What it does:**
1. ✅ Starts PostgreSQL database
2. ✅ Creates database if needed
3. ✅ Builds backend WAR file
4. ✅ Downloads Liberty (first time only)
5. ✅ Starts Liberty server
6. ✅ Configures frontend for Liberty

**Note:** After Liberty starts, open a NEW terminal and run:
```bash
cd frontend-tier && npm start
```

**Access:**
- Backend: `http://localhost:9080/order-placement-backend/api/orders`
- Frontend: `http://localhost:3000`

**To stop:** Press `Ctrl + C` in both terminals

---

## 📋 Complete Instructions

### Step 1: Make sure you're in the project directory
```bash
cd /Users/amitesh/Desktop/order-placement-system
```

### Step 2: Run the script
```bash
# For Tomcat (easier)
./run-all-tomcat.sh

# OR for Liberty
./run-all-liberty.sh
```

### Step 3: Wait for startup
- Tomcat: ~20 seconds
- Liberty: ~30-60 seconds (first time may take longer)

### Step 4: Test the application
Open browser to `http://localhost:3000` and:
1. Fill out the order form
2. Click "Create Order"
3. See order appear in the list
4. Update status, delete orders

---

## 🧪 Quick Test Commands

### Test Backend (Tomcat):
```bash
curl http://localhost:8080/order-placement-backend/api/orders
```

### Test Backend (Liberty):
```bash
curl http://localhost:9080/order-placement-backend/api/orders
```

### Test Database:
```bash
psql -d order_placement_db -c "SELECT * FROM orders;"
```

---

## 🛑 Stopping the Application

### For Tomcat:
```bash
# Press Ctrl+C in the terminal running the script

# Or manually stop Tomcat:
$CATALINA_HOME/bin/shutdown.sh
```

### For Liberty:
```bash
# Press Ctrl+C in both terminals (backend and frontend)

# Or manually stop Liberty:
cd backend-tier
mvn liberty:stop
```

---

## 🔧 Troubleshooting

### Issue: "Permission denied"
```bash
chmod +x run-all-tomcat.sh run-all-liberty.sh
```

### Issue: "CATALINA_HOME not set"
```bash
export CATALINA_HOME=/opt/homebrew/opt/tomcat@9/libexec
```

### Issue: Port already in use
```bash
# For Tomcat (port 8080)
lsof -i :8080
kill -9 <PID>

# For Liberty (port 9080)
lsof -i :9080
kill -9 <PID>

# For Frontend (port 3000)
lsof -i :3000
kill -9 <PID>
```

### Issue: Frontend won't start
```bash
cd frontend-tier
rm -rf node_modules package-lock.json
npm install
```

---

## 📊 What Each Script Does

### run-all-tomcat.sh:
```
1. Check/Start PostgreSQL ✅
2. Create database if needed ✅
3. Build backend WAR ✅
4. Deploy to Tomcat ✅
5. Start Tomcat ✅
6. Configure frontend ✅
7. Start frontend ✅
```

### run-all-liberty.sh:
```
1. Check/Start PostgreSQL ✅
2. Create database if needed ✅
3. Build backend WAR ✅
4. Start Liberty (Maven downloads it) ✅
5. Configure frontend ✅
6. Instructions to start frontend ✅
```

---

## ✅ System Architecture

Both scripts start the same 3-tier architecture:

```
┌─────────────────────────────────────────┐
│  TIER 3: Frontend (React)               │
│  Port: 3000                             │
│  NO servlets ✅                         │
└──────────────┬──────────────────────────┘
               │ HTTP/REST
┌──────────────▼──────────────────────────┐
│  TIER 2: Backend (Java Servlets)        │
│  Port: 8080 (Tomcat) or 9080 (Liberty) │
│  Servlets ONLY here ✅                  │
└──────────────┬──────────────────────────┘
               │ JDBC
┌──────────────▼──────────────────────────┐
│  TIER 1: Database (PostgreSQL)          │
│  Port: 5432                             │
│  NO servlets ✅                         │
└─────────────────────────────────────────┘
```

---

## 🎯 Comparison

| Feature | Tomcat | Liberty |
|---------|--------|---------|
| Startup Time | ⚡ Fast (~20s) | 🐢 Slower (~60s) |
| Setup | ✅ Simple | ⚠️ More complex |
| One Command | ✅ Yes | ⚠️ Needs 2 terminals |
| Recommended | ✅ Yes | For IBM requirement |

---

## 🎉 Summary

**Easiest way to run everything:**

```bash
./run-all-tomcat.sh
```

That's it! One command starts all 3 tiers:
- ✅ Database (PostgreSQL)
- ✅ Backend (Tomcat with your servlet)
- ✅ Frontend (React)

**Your browser will open automatically to `http://localhost:3000`**

---

## 📝 For Your Manager

**Question:** "How do I run the system?"

**Answer:** "Just run `./run-all-tomcat.sh` - one command starts everything!"

**Architecture:** 
- ✅ Proper 3-tier separation
- ✅ Servlets in ONE tier only (backend)
- ✅ Works with Tomcat or Liberty
- ✅ Production ready

---

**Try it now: `./run-all-tomcat.sh`** 🚀