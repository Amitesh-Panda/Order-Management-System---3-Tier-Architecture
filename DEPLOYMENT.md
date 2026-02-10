# Deployment Guide - IBM Liberty & Tomcat

This guide covers deploying the 3-tier Order Placement System to IBM Liberty or Apache Tomcat.

## Prerequisites

- Java 11 or higher
- Maven 3.6+
- PostgreSQL 12+
- Node.js 14+ and npm (for frontend)
- IBM Liberty or Apache Tomcat

---

## Step 1: Database Setup (Tier 1)

### 1.1 Install PostgreSQL
```bash
# macOS
brew install postgresql
brew services start postgresql

# Linux (Ubuntu/Debian)
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 1.2 Create Database
```bash
# Connect to PostgreSQL
psql postgres

# Create database
CREATE DATABASE order_placement_db;

# Connect to database
\c order_placement_db

# Run schema
\i database-tier/schema.sql

# Verify
\dt
SELECT * FROM orders;

# Exit
\q
```

### 1.3 Configure Database User
```sql
-- Create user (if needed)
CREATE USER orderapp WITH PASSWORD 'your_password';

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE order_placement_db TO orderapp;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO orderapp;
```

---

## Step 2: Backend Build & Deployment (Tier 2)

### 2.1 Configure Database Connection
Edit `backend-tier/src/main/java/com/orderplacement/dao/DatabaseConnection.java`:
```java
private static final String DB_URL = "jdbc:postgresql://localhost:5432/order_placement_db";
private static final String DB_USER = "postgres";  // or your username
private static final String DB_PASSWORD = "your_password";
```

### 2.2 Build Backend WAR File
```bash
cd backend-tier

# Clean and build
mvn clean package

# WAR file created at: target/order-placement-backend.war
```

### 2.3 Deploy to IBM Liberty

#### Option A: Using Liberty Maven Plugin
```bash
# Install Liberty (if not installed)
mvn liberty:create

# Deploy and run
mvn liberty:run

# Access at: http://localhost:9080/order-placement-backend/api/orders
```

#### Option B: Manual Deployment
```bash
# 1. Download IBM Liberty from: https://openliberty.io/downloads/

# 2. Extract Liberty
unzip openliberty-*.zip
cd wlp

# 3. Create server
bin/server create orderPlacementServer

# 4. Copy WAR file
cp /path/to/backend-tier/target/order-placement-backend.war \
   usr/servers/orderPlacementServer/dropins/

# 5. Configure server.xml
# Edit: usr/servers/orderPlacementServer/server.xml
```

**server.xml configuration:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<server description="Order Placement Server">
    <featureManager>
        <feature>servlet-4.0</feature>
        <feature>jdbc-4.2</feature>
        <feature>jndi-1.0</feature>
    </featureManager>

    <httpEndpoint id="defaultHttpEndpoint"
                  host="*"
                  httpPort="9080"
                  httpsPort="9443" />

    <!-- PostgreSQL Library -->
    <library id="PostgreSQLLib">
        <fileset dir="${server.config.dir}/lib" includes="postgresql-*.jar"/>
    </library>

    <!-- DataSource Configuration -->
    <dataSource id="OrderDB" jndiName="jdbc/orderDB">
        <jdbcDriver libraryRef="PostgreSQLLib"/>
        <properties.postgresql 
            serverName="localhost"
            portNumber="5432"
            databaseName="order_placement_db"
            user="postgres"
            password="your_password"/>
    </dataSource>

    <applicationManager autoExpand="true"/>
</server>
```

```bash
# 6. Copy PostgreSQL JDBC driver
cp ~/.m2/repository/org/postgresql/postgresql/42.6.0/postgresql-42.6.0.jar \
   usr/servers/orderPlacementServer/lib/

# 7. Start server
bin/server start orderPlacementServer

# 8. View logs
tail -f usr/servers/orderPlacementServer/logs/messages.log

# 9. Stop server
bin/server stop orderPlacementServer
```

### 2.4 Deploy to Apache Tomcat

```bash
# 1. Download Tomcat from: https://tomcat.apache.org/download-90.cgi

# 2. Extract Tomcat
tar -xzf apache-tomcat-*.tar.gz
cd apache-tomcat-*

# 3. Copy WAR file
cp /path/to/backend-tier/target/order-placement-backend.war webapps/

# 4. Copy PostgreSQL JDBC driver
cp ~/.m2/repository/org/postgresql/postgresql/42.6.0/postgresql-42.6.0.jar lib/

# 5. Start Tomcat
bin/startup.sh

# 6. Access at: http://localhost:8080/order-placement-backend/api/orders

# 7. View logs
tail -f logs/catalina.out

# 8. Stop Tomcat
bin/shutdown.sh
```

### 2.5 Verify Backend Deployment
```bash
# Test API endpoint
curl http://localhost:8080/order-placement-backend/api/orders

# Should return JSON array of orders
```

---

## Step 3: Frontend Build & Deployment (Tier 3)

### 3.1 Install Dependencies
```bash
cd frontend-tier

# Install npm packages
npm install
```

### 3.2 Configure Backend URL
Edit `src/services/orderService.js`:
```javascript
// For IBM Liberty
const API_BASE_URL = 'http://localhost:9080/order-placement-backend/api/orders';

// For Tomcat
const API_BASE_URL = 'http://localhost:8080/order-placement-backend/api/orders';
```

### 3.3 Development Mode
```bash
# Run development server
npm start

# Access at: http://localhost:3000
```

### 3.4 Production Build
```bash
# Create optimized build
npm run build

# Output in 'build' directory
```

### 3.5 Deployment Options

#### Option A: Serve with Backend (Recommended for 3-Tier Demo)
```bash
# Copy React build to backend webapp
cp -r build/* ../backend-tier/src/main/webapp/

# Rebuild backend WAR
cd ../backend-tier
mvn clean package

# Redeploy WAR file
# Access frontend at: http://localhost:8080/order-placement-backend/
```

#### Option B: Separate Static Hosting
```bash
# Deploy to Netlify, Vercel, or AWS S3
# Update CORS settings in backend servlet
```

#### Option C: Serve with Node.js
```bash
# Install serve
npm install -g serve

# Serve build directory
serve -s build -p 3000
```

---

## Step 4: Testing the Complete System

### 4.1 Verify All Tiers

**Database Tier:**
```bash
psql -U postgres -d order_placement_db -c "SELECT COUNT(*) FROM orders;"
```

**Backend Tier:**
```bash
# Test GET
curl http://localhost:8080/order-placement-backend/api/orders

# Test POST
curl -X POST http://localhost:8080/order-placement-backend/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Test User",
    "customerEmail": "test@example.com",
    "productName": "Test Product",
    "quantity": 1,
    "unitPrice": 100.00,
    "deliveryAddress": "Test Address",
    "phoneNumber": "1234567890"
  }'
```

**Frontend Tier:**
```bash
# Open browser
open http://localhost:3000  # or http://localhost:8080/order-placement-backend/
```

### 4.2 End-to-End Test
1. Open frontend in browser
2. Fill out order form
3. Submit order
4. Verify order appears in list
5. Update order status
6. Check database for changes

---

## Step 5: Production Deployment Checklist

### Security
- [ ] Change default database password
- [ ] Use environment variables for credentials
- [ ] Enable HTTPS/SSL
- [ ] Configure proper CORS settings
- [ ] Add authentication/authorization
- [ ] Sanitize user inputs

### Performance
- [ ] Enable database connection pooling
- [ ] Add caching layer (Redis)
- [ ] Optimize database queries
- [ ] Minify frontend assets
- [ ] Enable gzip compression

### Monitoring
- [ ] Set up logging (Log4j, SLF4J)
- [ ] Configure health check endpoints
- [ ] Add application monitoring (New Relic, DataDog)
- [ ] Set up error tracking (Sentry)

### Backup
- [ ] Configure database backups
- [ ] Document recovery procedures
- [ ] Test backup restoration

---

## Troubleshooting

### Backend Issues

**ClassNotFoundException: org.postgresql.Driver**
```bash
# Ensure PostgreSQL JDBC driver is in lib directory
cp postgresql-*.jar $CATALINA_HOME/lib/  # Tomcat
cp postgresql-*.jar $WLP_HOME/usr/servers/yourserver/lib/  # Liberty
```

**Connection refused to database**
```bash
# Check PostgreSQL is running
pg_isready

# Check connection settings
psql -U postgres -d order_placement_db
```

**404 Not Found**
```bash
# Verify WAR deployment
ls $CATALINA_HOME/webapps/  # Should see order-placement-backend.war

# Check logs
tail -f $CATALINA_HOME/logs/catalina.out
```

### Frontend Issues

**CORS Error**
- Ensure backend servlet has CORS headers
- Check `OrderServlet.java` doOptions() method

**API Connection Failed**
- Verify backend URL in `orderService.js`
- Check backend is running and accessible

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND TIER (Tier 3)                  │
│                                                              │
│  React Application (Port 3000 or served with backend)       │
│  - OrderForm.js                                              │
│  - OrderList.js                                              │
│  - orderService.js (HTTP Client)                             │
└──────────────────────┬──────────────────────────────────────┘
                       │ HTTP/REST API
                       │ (JSON)
┌──────────────────────▼──────────────────────────────────────┐
│                     BACKEND TIER (Tier 2)                   │
│                                                              │
│  Java Servlets (Port 8080/9080)                             │
│  - OrderServlet.java (Controller)                            │
│  - OrderDAO.java (Data Access)                               │
│  - DatabaseConnection.java                                   │
│  Deployed as: order-placement-backend.war                    │
└──────────────────────┬──────────────────────────────────────┘
                       │ JDBC
                       │ (SQL)
┌──────────────────────▼──────────────────────────────────────┐
│                     DATABASE TIER (Tier 1)                  │
│                                                              │
│  PostgreSQL Database (Port 5432)                             │
│  - orders table                                              │
│  - Indexes                                                   │
└─────────────────────────────────────────────────────────────┘
```

---

## Quick Start Commands

```bash
# 1. Start Database
brew services start postgresql
psql -U postgres -d order_placement_db -f database-tier/schema.sql

# 2. Build & Deploy Backend
cd backend-tier
mvn clean package
cp target/order-placement-backend.war $CATALINA_HOME/webapps/
$CATALINA_HOME/bin/startup.sh

# 3. Run Frontend
cd frontend-tier
npm install
npm start

# 4. Access Application
open http://localhost:3000
```

---

## Support

For issues or questions:
1. Check logs in respective tier directories
2. Verify all services are running
3. Test each tier independently
4. Review configuration files