# IBM Liberty - Multiple Deployment Options

You have **4 different ways** to deploy your application to IBM Liberty. Try each one until you find what works!

---

## 🎯 Option 1: Maven Liberty Plugin (Easiest - Auto-downloads Liberty)

This is the **recommended** approach - Maven downloads Liberty automatically.

```bash
cd /Users/amitesh/Desktop/order-placement-system/backend-tier

# Start Liberty in development mode (hot-reload enabled)
mvn liberty:dev
```

**What happens:**
- Maven downloads Liberty automatically (first time only)
- Creates server configuration
- Deploys your WAR file
- Starts server on port 9080
- Enables hot-reload

**Access:** `http://localhost:9080/order-placement-backend/api/orders`

**To stop:** Press `Ctrl + C`

---

## 🎯 Option 2: Maven Liberty Run (Production-like)

Similar to Option 1, but runs in production mode (no hot-reload).

```bash
cd /Users/amitesh/Desktop/order-placement-system/backend-tier

# Run Liberty server
mvn liberty:run
```

**To stop:**
```bash
# In another terminal
cd backend-tier
mvn liberty:stop
```

---

## 🎯 Option 3: Manual Liberty Installation + Maven Deploy

Download and install Liberty manually, then use Maven to deploy.

### Step 1: Download Liberty
```bash
# Create directory
mkdir -p ~/liberty
cd ~/liberty

# Download OpenLiberty (choose latest version)
curl -L -o openliberty.zip https://public.dhe.ibm.com/ibmdl/export/pub/software/openliberty/runtime/release/24.0.0.1/openliberty-24.0.0.1.zip

# Extract
unzip openliberty.zip

# Set environment variable
export WLP_HOME=~/liberty/wlp
echo 'export WLP_HOME=~/liberty/wlp' >> ~/.zshrc
echo 'export PATH=$WLP_HOME/bin:$PATH' >> ~/.zshrc
source ~/.zshrc
```

### Step 2: Create Server
```bash
# Create a new server
$WLP_HOME/bin/server create orderServer

# Server created at: $WLP_HOME/usr/servers/orderServer
```

### Step 3: Configure Server
Create `$WLP_HOME/usr/servers/orderServer/server.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<server description="Order Placement Server">
    <featureManager>
        <feature>servlet-4.0</feature>
        <feature>jdbc-4.2</feature>
    </featureManager>

    <httpEndpoint id="defaultHttpEndpoint"
                  host="*"
                  httpPort="9080"
                  httpsPort="9443" />

    <applicationMonitor updateTrigger="polled" pollingRate="500ms"/>
</server>
```

### Step 4: Deploy WAR File
```bash
# Copy WAR to dropins directory
cp /Users/amitesh/Desktop/order-placement-system/backend-tier/target/order-placement-backend.war \
   $WLP_HOME/usr/servers/orderServer/dropins/
```

### Step 5: Start Server
```bash
# Start server
$WLP_HOME/bin/server start orderServer

# Check status
$WLP_HOME/bin/server status orderServer

# View logs
tail -f $WLP_HOME/usr/servers/orderServer/logs/messages.log
```

### Step 6: Stop Server
```bash
$WLP_HOME/bin/server stop orderServer
```

---

## 🎯 Option 4: Docker Container with Liberty

Run Liberty in a Docker container (if you have Docker installed).

### Step 1: Create Dockerfile
Create `backend-tier/Dockerfile`:

```dockerfile
FROM icr.io/appcafe/open-liberty:full-java11-openj9-ubi

# Copy WAR file
COPY target/order-placement-backend.war /config/dropins/

# Copy server configuration
COPY src/main/liberty/config/server.xml /config/

# Expose port
EXPOSE 9080

# Run Liberty
CMD ["/opt/ol/wlp/bin/server", "run", "defaultServer"]
```

### Step 2: Create server.xml
Create `backend-tier/src/main/liberty/config/server.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<server description="Order Placement Server">
    <featureManager>
        <feature>servlet-4.0</feature>
        <feature>jdbc-4.2</feature>
    </featureManager>

    <httpEndpoint id="defaultHttpEndpoint"
                  host="*"
                  httpPort="9080"
                  httpsPort="9443" />
</server>
```

### Step 3: Build and Run
```bash
cd /Users/amitesh/Desktop/order-placement-system/backend-tier

# Build Docker image
docker build -t order-placement-backend .

# Run container
docker run -d -p 9080:9080 --name order-backend order-placement-backend

# View logs
docker logs -f order-backend

# Stop container
docker stop order-backend
docker rm order-backend
```

---

## 🎯 Option 5: Liberty Developer Tools (Eclipse/IntelliJ)

If you use an IDE, you can install Liberty tools.

### For Eclipse:
1. Install "IBM Liberty Developer Tools" from Eclipse Marketplace
2. Right-click project → Run As → Run on Server
3. Select Liberty Server

### For IntelliJ IDEA:
1. Install "Liberty" plugin
2. Configure Liberty server in Run/Debug Configurations
3. Deploy and run

---

## 🔍 Troubleshooting Each Option

### Option 1/2 (Maven Plugin) Issues:

**Issue: Maven can't download Liberty**
```bash
# Check internet connection
ping public.dhe.ibm.com

# Try with explicit download
mvn liberty:create -DskipTests

# Then run
mvn liberty:dev
```

**Issue: Port 9080 in use**
```bash
# Find process
lsof -i :9080

# Kill it
kill -9 <PID>

# Or change port in pom.xml
```

### Option 3 (Manual Install) Issues:

**Issue: Server won't start**
```bash
# Check logs
tail -f $WLP_HOME/usr/servers/orderServer/logs/messages.log

# Common issues:
# - Missing features in server.xml
# - Port already in use
# - WAR file not found
```

**Issue: Application not deploying**
```bash
# Check dropins directory
ls -la $WLP_HOME/usr/servers/orderServer/dropins/

# Verify WAR file is there
# Check file permissions
chmod 644 $WLP_HOME/usr/servers/orderServer/dropins/order-placement-backend.war
```

### Option 4 (Docker) Issues:

**Issue: Docker not installed**
```bash
# Install Docker Desktop for Mac
brew install --cask docker

# Start Docker Desktop
open -a Docker
```

---

## 📊 Comparison of Options

| Option | Difficulty | Setup Time | Best For |
|--------|-----------|------------|----------|
| 1. Maven Dev | ⭐ Easy | 2 min | Development |
| 2. Maven Run | ⭐ Easy | 2 min | Testing |
| 3. Manual Install | ⭐⭐ Medium | 10 min | Production-like |
| 4. Docker | ⭐⭐⭐ Advanced | 15 min | Containerization |
| 5. IDE Tools | ⭐⭐ Medium | 5 min | IDE users |

---

## ✅ Recommended Approach

**Start with Option 1** (Maven Liberty Plugin):

```bash
cd backend-tier
mvn clean package
mvn liberty:dev
```

If that doesn't work, try **Option 3** (Manual Install).

---

## 🎯 After Liberty Starts

Regardless of which option you use, once Liberty is running:

### Test Backend:
```bash
curl http://localhost:9080/order-placement-backend/api/orders
```

### Start Frontend:
```bash
cd frontend-tier
cp .env.liberty .env
npm start
```

---

## 📝 Quick Commands Reference

```bash
# Option 1: Maven Dev Mode
mvn liberty:dev

# Option 2: Maven Run Mode
mvn liberty:run
mvn liberty:stop

# Option 3: Manual Liberty
server start orderServer
server stop orderServer
server status orderServer

# Option 4: Docker
docker run -d -p 9080:9080 order-placement-backend
docker stop order-backend

# View logs (all options)
# Maven: Check terminal output
# Manual: tail -f $WLP_HOME/usr/servers/orderServer/logs/messages.log
# Docker: docker logs -f order-backend
```

---

## 🆘 Still Not Working?

If none of the Liberty options work, remember:

**Your system works perfectly with Tomcat!**

The architecture is the same - just the port changes (8080 vs 9080).

See `USE_TOMCAT_INSTEAD.md` for Tomcat instructions.

---

**Try Option 1 first - it's the easiest!** 🚀