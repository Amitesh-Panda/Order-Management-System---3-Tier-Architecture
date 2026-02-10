# IBM Liberty Setup and Deployment Guide

## Quick Setup for macOS

### Option 1: Using Maven Liberty Plugin (Recommended - No Manual Install Needed)

Your project already has the Liberty Maven plugin configured! You can run Liberty directly:

```bash
cd backend-tier

# This will download Liberty automatically and run your app
mvn liberty:dev

# Access at: http://localhost:9080/order-placement-backend/api/orders
```

**That's it!** Maven will:
1. Download Liberty automatically
2. Create a server
3. Deploy your WAR file
4. Start the server
5. Enable hot-reload for development

### Option 2: Manual Liberty Installation

If you prefer to install Liberty manually:

#### Step 1: Download Liberty
```bash
# Create directory for Liberty
mkdir -p ~/liberty
cd ~/liberty

# Download OpenLiberty (latest version)
curl -L -o openliberty.zip https://public.dhe.ibm.com/ibmdl/export/pub/software/openliberty/runtime/release/23.0.0.12/openliberty-23.0.0.12.zip

# Extract
unzip openliberty.zip
```

#### Step 2: Set Environment Variables
```bash
# Add to ~/.zshrc or ~/.bash_profile
export WLP_HOME=~/liberty/wlp
export PATH=$WLP_HOME/bin:$PATH

# Reload
source ~/.zshrc
```

#### Step 3: Create Server
```bash
# Create a new server
$WLP_HOME/bin/server create orderPlacementServer

# Server created at: $WLP_HOME/usr/servers/orderPlacementServer
```

#### Step 4: Configure Server
Create/edit `$WLP_HOME/usr/servers/orderPlacementServer/server.xml`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<server description="Order Placement Server">
    <!-- Enable features -->
    <featureManager>
        <feature>servlet-4.0</feature>
        <feature>jdbc-4.2</feature>
        <feature>jndi-1.0</feature>
    </featureManager>

    <!-- HTTP endpoint -->
    <httpEndpoint id="defaultHttpEndpoint"
                  host="*"
                  httpPort="9080"
                  httpsPort="9443" />

    <!-- Application -->
    <webApplication id="order-placement-backend"
                    location="order-placement-backend.war"
                    contextRoot="/order-placement-backend">
    </webApplication>

    <!-- Logging -->
    <logging traceSpecification="*=info" />
</server>
```

#### Step 5: Deploy Application
```bash
# Copy WAR file to dropins directory
cp /Users/amitesh/Desktop/order-placement-system/backend-tier/target/order-placement-backend.war \
   $WLP_HOME/usr/servers/orderPlacementServer/dropins/

# Or copy to apps directory (if using server.xml config above)
cp /Users/amitesh/Desktop/order-placement-system/backend-tier/target/order-placement-backend.war \
   $WLP_HOME/usr/servers/orderPlacementServer/apps/
```

#### Step 6: Start Server
```bash
# Start server
$WLP_HOME/bin/server start orderPlacementServer

# Check status
$WLP_HOME/bin/server status orderPlacementServer

# View logs
tail -f $WLP_HOME/usr/servers/orderPlacementServer/logs/messages.log
```

#### Step 7: Verify Deployment
```bash
# Test API
curl http://localhost:9080/order-placement-backend/api/orders

# Should return JSON array of orders
```

#### Step 8: Stop Server
```bash
$WLP_HOME/bin/server stop orderPlacementServer
```

---

## Troubleshooting

### Issue: Port 9080 already in use
```bash
# Find process using port
lsof -i :9080

# Kill process
kill -9 <PID>

# Or change port in server.xml
```

### Issue: Application not deploying
```bash
# Check logs
tail -f $WLP_HOME/usr/servers/orderPlacementServer/logs/messages.log

# Look for errors related to:
# - Missing features
# - Application errors
# - Database connection issues
```

### Issue: Database connection fails
```bash
# Ensure PostgreSQL is running
brew services list | grep postgresql

# Test connection
psql -d order_placement_db -c "SELECT 1;"

# Check credentials in DatabaseConnection.java
```

---

## Comparison: Liberty vs Tomcat

| Feature | IBM Liberty | Apache Tomcat |
|---------|-------------|---------------|
| Port | 9080 | 8080 |
| Start Command | `server start` | `startup.sh` |
| Stop Command | `server stop` | `shutdown.sh` |
| Config File | server.xml | server.xml |
| Deploy Location | dropins/ or apps/ | webapps/ |
| Hot Deploy | Yes | Yes |
| Lightweight | Yes | Yes |

---

## Quick Commands Reference

```bash
# Using Maven (Easiest)
cd backend-tier
mvn liberty:dev                    # Start in dev mode
mvn liberty:run                    # Start server
mvn liberty:stop                   # Stop server

# Manual Liberty
server create myServer             # Create server
server start myServer              # Start server
server stop myServer               # Stop server
server status myServer             # Check status
server dump myServer               # Create dump for debugging

# View logs
tail -f $WLP_HOME/usr/servers/orderPlacementServer/logs/messages.log
tail -f $WLP_HOME/usr/servers/orderPlacementServer/logs/console.log
```

---

## Testing Your Deployment

Once Liberty is running, test all endpoints:

```bash
# Get all orders
curl http://localhost:9080/order-placement-backend/api/orders

# Create order
curl -X POST http://localhost:9080/order-placement-backend/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Test User",
    "customerEmail": "test@example.com",
    "productName": "Test Product",
    "quantity": 1,
    "unitPrice": 1000.00,
    "deliveryAddress": "Test Address",
    "phoneNumber": "1234567890"
  }'

# Update order status
curl -X PUT http://localhost:9080/order-placement-backend/api/orders/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "SHIPPED"}'

# Delete order
curl -X DELETE http://localhost:9080/order-placement-backend/api/orders/1
```

---

## Frontend Configuration for Liberty

Update `frontend-tier/src/services/orderService.js`:

```javascript
// Change from Tomcat port 8080 to Liberty port 9080
const API_BASE_URL = 'http://localhost:9080/order-placement-backend/api/orders';
```

Then restart frontend:
```bash
cd frontend-tier
npm start
```

---

## Recommended: Use Maven Liberty Plugin

The **easiest way** is to use the Maven plugin already in your pom.xml:

```bash
cd backend-tier

# Start in development mode (auto-reload on changes)
mvn liberty:dev

# Press Ctrl+C to stop
```

This automatically:
- Downloads Liberty if not present
- Creates server configuration
- Deploys your application
- Starts the server
- Enables hot-reload

**No manual installation needed!**