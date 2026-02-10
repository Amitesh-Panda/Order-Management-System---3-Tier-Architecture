# Running Order Placement System with IBM Liberty

## 🎯 Quick Start (Easiest Method)

### Step 1: Start Backend with Liberty
```bash
# From project root directory
./start-liberty.sh
```

This script will:
- ✅ Check and start PostgreSQL
- ✅ Build the backend WAR file
- ✅ Download Liberty automatically (first time only)
- ✅ Deploy and start your application
- ✅ Enable hot-reload for development

**Backend will be available at:** `http://localhost:9080/order-placement-backend/api/orders`

### Step 2: Configure Frontend for Liberty
```bash
# In a NEW terminal window
cd frontend-tier

# Copy Liberty configuration
cp .env.liberty .env

# Install dependencies (if not done)
npm install

# Start frontend
npm start
```

**Frontend will open at:** `http://localhost:3000`

---

## 🔍 Verify Everything is Working

### Test Backend API
```bash
# Get all orders
curl http://localhost:9080/order-placement-backend/api/orders

# Should return JSON array of orders
```

### Test Frontend
1. Open browser: `http://localhost:3000`
2. Fill out the order form
3. Click "Create Order"
4. Order should appear in the list below

---

## 📊 Architecture Confirmation

Your system now has **PROPER 3-TIER ARCHITECTURE**:

```
┌─────────────────────────────────────────────────────────────┐
│                   TIER 3: PRESENTATION LAYER                 │
│                                                              │
│  Technology: React (JavaScript)                              │
│  Location: frontend-tier/                                    │
│  Port: 3000                                                  │
│  Responsibility: UI ONLY - No business logic                 │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ HTTP/REST API (JSON)
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   TIER 2: BUSINESS LOGIC LAYER               │
│                                                              │
│  Technology: Java Servlets + JDBC                            │
│  Location: backend-tier/                                     │
│  Port: 9080 (Liberty) or 8080 (Tomcat)                      │
│  Responsibility: Business Logic ONLY                         │
│  ✅ SERVLETS ARE ONLY IN THIS TIER                          │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       │ JDBC (SQL)
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                   TIER 1: DATA LAYER                         │
│                                                              │
│  Technology: PostgreSQL                                      │
│  Port: 5432                                                  │
│  Responsibility: Data Storage ONLY                           │
└─────────────────────────────────────────────────────────────┘
```

**✅ Your manager's requirement is met:** Servlets are ONLY in Tier 2 (Backend)

---

## 🔄 Switching Between Tomcat and Liberty

### For Liberty (Port 9080):
```bash
# Backend
cd backend-tier
mvn liberty:dev

# Frontend
cd frontend-tier
cp .env.liberty .env
npm start
```

### For Tomcat (Port 8080):
```bash
# Backend
cp backend-tier/target/order-placement-backend.war $CATALINA_HOME/webapps/
$CATALINA_HOME/bin/startup.sh

# Frontend
cd frontend-tier
cp .env.tomcat .env
npm start
```

---

## 🛑 Stopping the Application

### Stop Liberty:
```bash
# In the terminal running Liberty, press:
Ctrl + C

# Or from another terminal:
cd backend-tier
mvn liberty:stop
```

### Stop Frontend:
```bash
# In the terminal running npm start, press:
Ctrl + C
```

### Stop PostgreSQL (optional):
```bash
brew services stop postgresql@14
```

---

## 📝 Liberty Commands Reference

```bash
# Development mode (hot-reload, recommended)
mvn liberty:dev

# Run mode (production-like)
mvn liberty:run

# Stop server
mvn liberty:stop

# Create server
mvn liberty:create

# Deploy application
mvn liberty:deploy

# View server info
mvn liberty:server-info
```

---

## 🐛 Troubleshooting

### Issue: Liberty won't start
```bash
# Check if port 9080 is in use
lsof -i :9080

# Kill process if needed
kill -9 <PID>

# Try again
cd backend-tier
mvn liberty:dev
```

### Issue: Frontend can't connect to backend
```bash
# 1. Verify backend is running
curl http://localhost:9080/order-placement-backend/api/orders

# 2. Check frontend .env file
cat frontend-tier/.env
# Should show: REACT_APP_API_URL=http://localhost:9080/...

# 3. Restart frontend
cd frontend-tier
npm start
```

### Issue: Database connection error
```bash
# Check PostgreSQL is running
brew services list | grep postgresql

# Test database connection
psql -d order_placement_db -c "SELECT COUNT(*) FROM orders;"

# Check credentials in backend-tier/src/main/java/com/orderplacement/dao/DatabaseConnection.java
```

### Issue: Maven build fails
```bash
# Clean and rebuild
cd backend-tier
mvn clean install -U

# If still fails, check Java version
java -version
# Should be Java 11 or higher
```

---

## ✅ Verification Checklist

Before presenting to your manager, verify:

- [ ] PostgreSQL is running and database exists
- [ ] Backend builds successfully (`mvn clean package`)
- [ ] Liberty starts without errors (`mvn liberty:dev`)
- [ ] Backend API responds: `curl http://localhost:9080/order-placement-backend/api/orders`
- [ ] Frontend starts successfully (`npm start`)
- [ ] Frontend connects to backend (check browser console for errors)
- [ ] Can create new orders through UI
- [ ] Can view orders in the list
- [ ] Can update order status
- [ ] Can delete orders
- [ ] All 3 tiers are clearly separated
- [ ] Servlets are ONLY in backend tier (not in frontend or database)

---

## 📚 Additional Resources

- **Liberty Setup Guide:** See `LIBERTY_SETUP_GUIDE.md`
- **General Deployment:** See `DEPLOYMENT.md`
- **Installation Guide:** See `INSTALLATION_GUIDE.md`
- **Startup Guide:** See `STARTUP_GUIDE.md`

---

## 🎓 What You've Accomplished

✅ **Proper 3-Tier Architecture**
- Frontend: React (Presentation Layer)
- Backend: Java Servlets (Business Logic Layer) ← **Servlets ONLY here**
- Database: PostgreSQL (Data Layer)

✅ **Dual Deployment Support**
- Works with IBM Liberty (port 9080)
- Works with Apache Tomcat (port 8080)

✅ **RESTful API**
- Complete CRUD operations
- JSON request/response
- Proper HTTP methods

✅ **Production Ready**
- WAR file deployment
- Environment-based configuration
- Comprehensive documentation

---

**Your system is complete and follows best practices!** 🎉