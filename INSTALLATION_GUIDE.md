# Complete Installation Guide - Order Placement System

This guide will walk you through installing **everything** you need to run the 3-tier Order Placement System on macOS.

## 📋 Prerequisites Checklist

Before starting, you'll need to install:
- ✅ Java Development Kit (JDK) 11 or higher
- ✅ Apache Maven 3.6+
- ✅ PostgreSQL 12+
- ✅ Node.js 14+ and npm
- ✅ Apache Tomcat 9+ OR IBM Liberty
- ✅ A text editor or IDE (VS Code, IntelliJ IDEA, Eclipse)

---

## 🔧 Step-by-Step Installation

### Step 1: Install Homebrew (if not already installed)

Homebrew is a package manager for macOS that makes installation easier.

```bash
# Check if Homebrew is installed
brew --version

# If not installed, install it:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Verify installation
brew --version
```

---

### Step 2: Install Java Development Kit (JDK)

```bash
# Install OpenJDK 11
brew install openjdk@11

# Add to PATH (add this to your ~/.zshrc or ~/.bash_profile)
echo 'export PATH="/opt/homebrew/opt/openjdk@11/bin:$PATH"' >> ~/.zshrc

# Reload shell configuration
source ~/.zshrc

# Verify installation
java -version
# Should show: openjdk version "11.x.x"

javac -version
# Should show: javac 11.x.x
```

**Expected Output:**
```
openjdk version "11.0.x" 2023-xx-xx
OpenJDK Runtime Environment (build 11.0.x+x)
OpenJDK 64-Bit Server VM (build 11.0.x+x, mixed mode)
```

---

### Step 3: Install Apache Maven

```bash
# Install Maven
brew install maven

# Verify installation
mvn -version

# Should show Maven version, Java version, and OS info
```

**Expected Output:**
```
Apache Maven 3.9.x
Maven home: /opt/homebrew/Cellar/maven/3.9.x/libexec
Java version: 11.0.x, vendor: Homebrew
```

---

### Step 4: Install PostgreSQL

```bash
# Install PostgreSQL
brew install postgresql@14

# Start PostgreSQL service
brew services start postgresql@14

# Verify installation
psql --version
# Should show: psql (PostgreSQL) 14.x

# Check if PostgreSQL is running
brew services list | grep postgresql
# Should show: postgresql@14  started
```

**Set up PostgreSQL:**
```bash
# Connect to PostgreSQL (default user is your macOS username)
psql postgres

# You should see:
# psql (14.x)
# Type "help" for help.
# postgres=#

# Set a password for postgres user (optional but recommended)
ALTER USER postgres WITH PASSWORD 'postgres';

# Exit
\q
```

---

### Step 5: Install Node.js and npm

```bash
# Install Node.js (includes npm)
brew install node

# Verify installation
node --version
# Should show: v18.x.x or higher

npm --version
# Should show: 9.x.x or higher
```

**Expected Output:**
```
v18.17.0
9.6.7
```

---

### Step 6: Install Apache Tomcat

```bash
# Install Tomcat 9
brew install tomcat@9

# Note the installation path (usually /opt/homebrew/opt/tomcat@9)

# Set CATALINA_HOME environment variable
echo 'export CATALINA_HOME=/opt/homebrew/opt/tomcat@9/libexec' >> ~/.zshrc
source ~/.zshrc

# Verify
echo $CATALINA_HOME
# Should show: /opt/homebrew/opt/tomcat@9/libexec
```

**Alternative: Download Tomcat Manually**
```bash
# Download from https://tomcat.apache.org/download-90.cgi
cd ~/Downloads
curl -O https://dlcdn.apache.org/tomcat/tomcat-9/v9.0.82/bin/apache-tomcat-9.0.82.tar.gz

# Extract
tar -xzf apache-tomcat-9.0.82.tar.gz

# Move to a permanent location
sudo mv apache-tomcat-9.0.82 /usr/local/tomcat

# Set environment variable
echo 'export CATALINA_HOME=/usr/local/tomcat' >> ~/.zshrc
source ~/.zshrc
```

---

### Step 7: Install Git (Optional but Recommended)

```bash
# Install Git
brew install git

# Verify
git --version
```

---

## 🎯 Verify All Installations

Run these commands to verify everything is installed correctly:

```bash
# Java
java -version
javac -version

# Maven
mvn -version

# PostgreSQL
psql --version
brew services list | grep postgresql

# Node.js and npm
node --version
npm --version

# Tomcat
echo $CATALINA_HOME
ls $CATALINA_HOME

# Git (optional)
git --version
```

---

## 🚀 Setting Up the Project

Now that everything is installed, let's set up the project:

### 1. Navigate to Project Directory
```bash
cd /Users/amitesh/Desktop/order-placement-system
```

### 2. Set Up Database (Tier 1)

```bash
# Start PostgreSQL (if not already running)
brew services start postgresql@14

# Create database
psql postgres -c "CREATE DATABASE order_placement_db;"

# Run schema
psql -d order_placement_db -f database-tier/schema.sql

# Verify
psql -d order_placement_db -c "SELECT * FROM orders;"
```

**Expected Output:**
```
CREATE DATABASE
CREATE TABLE
CREATE INDEX
...
 order_id | customer_name | customer_email | ...
----------+---------------+----------------+-----
        1 | John Doe      | john@...       | ...
        2 | Jane Smith    | jane@...       | ...
(2 rows)
```

### 3. Configure Backend Database Connection

```bash
# Edit the database connection file
cd backend-tier
nano src/main/java/com/orderplacement/dao/DatabaseConnection.java

# Or use VS Code
code src/main/java/com/orderplacement/dao/DatabaseConnection.java
```

**Update these lines:**
```java
private static final String DB_PASSWORD = "postgres"; // Change to your password
```

### 4. Build Backend (Tier 2)

```bash
# Make sure you're in backend-tier directory
cd /Users/amitesh/Desktop/order-placement-system/backend-tier

# Clean and build
mvn clean package

# This will:
# 1. Download all dependencies (first time only)
# 2. Compile Java code
# 3. Run tests
# 4. Create WAR file
```

**Expected Output:**
```
[INFO] BUILD SUCCESS
[INFO] Total time: 30.123 s
[INFO] Finished at: 2024-xx-xx...
```

**WAR file location:** `target/order-placement-backend.war`

### 5. Deploy Backend to Tomcat

```bash
# Copy WAR file to Tomcat webapps directory
cp target/order-placement-backend.war $CATALINA_HOME/webapps/

# Start Tomcat
$CATALINA_HOME/bin/startup.sh

# Wait 10-15 seconds for deployment

# Check if deployed
ls $CATALINA_HOME/webapps/
# Should see: order-placement-backend.war and order-placement-backend/ directory
```

**Verify Backend is Running:**
```bash
# Test API endpoint
curl http://localhost:8080/order-placement-backend/api/orders

# Should return JSON array of orders
```

### 6. Set Up Frontend (Tier 3)

```bash
# Navigate to frontend directory
cd /Users/amitesh/Desktop/order-placement-system/frontend-tier

# Install dependencies (first time only - takes 2-3 minutes)
npm install

# This will download all React dependencies
```

**Expected Output:**
```
added 1500+ packages in 2m
```

### 7. Start Frontend Development Server

```bash
# Make sure you're in frontend-tier directory
npm start

# This will:
# 1. Start development server on port 3000
# 2. Automatically open browser
# 3. Enable hot-reload for development
```

**Expected Output:**
```
Compiled successfully!

You can now view order-placement-frontend in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

---

## 🎉 Testing the Complete System

### 1. Access the Application
Open your browser and go to: **http://localhost:3000**

### 2. Test Order Creation
1. Fill out the order form
2. Click "Create Order"
3. Order should appear in the list below

### 3. Test Order Management
1. Change order status using dropdown
2. Delete an order using the delete button

### 4. Verify Database
```bash
# Check database for new orders
psql -d order_placement_db -c "SELECT * FROM orders ORDER BY order_date DESC LIMIT 5;"
```

---

## 🔍 Troubleshooting

### Issue 1: PostgreSQL Not Starting
```bash
# Check status
brew services list | grep postgresql

# Restart
brew services restart postgresql@14

# Check logs
tail -f /opt/homebrew/var/log/postgresql@14.log
```

### Issue 2: Tomcat Port Already in Use
```bash
# Find process using port 8080
lsof -i :8080

# Kill the process
kill -9 <PID>

# Or change Tomcat port
# Edit: $CATALINA_HOME/conf/server.xml
# Change: <Connector port="8080" to <Connector port="8081"
```

### Issue 3: Maven Build Fails
```bash
# Clear Maven cache
rm -rf ~/.m2/repository

# Rebuild
mvn clean install -U
```

### Issue 4: Frontend Can't Connect to Backend
```bash
# Check backend is running
curl http://localhost:8080/order-placement-backend/api/orders

# Check CORS settings in OrderServlet.java
# Ensure this line exists:
# response.setHeader("Access-Control-Allow-Origin", "*");
```

### Issue 5: npm install Fails
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

---

## 📦 Summary of Installed Software

| Software | Version | Purpose | Installation Command |
|----------|---------|---------|---------------------|
| Java JDK | 11+ | Backend development | `brew install openjdk@11` |
| Maven | 3.6+ | Build backend | `brew install maven` |
| PostgreSQL | 14+ | Database | `brew install postgresql@14` |
| Node.js | 18+ | Frontend runtime | `brew install node` |
| npm | 9+ | Frontend package manager | (included with Node.js) |
| Tomcat | 9+ | Application server | `brew install tomcat@9` |

---

## 🎓 Next Steps

1. **Explore the Code:**
   - Backend: `backend-tier/src/main/java/com/orderplacement/`
   - Frontend: `frontend-tier/src/`

2. **Read Documentation:**
   - Main README: `README.md`
   - Deployment Guide: `DEPLOYMENT.md`
   - Tier-specific READMEs in each directory

3. **Customize:**
   - Add new fields to orders
   - Implement authentication
   - Add more features

4. **Deploy to Production:**
   - Follow `DEPLOYMENT.md` for production deployment
   - Configure proper security settings
   - Set up monitoring and logging

---

## 🆘 Getting Help

If you encounter issues:

1. **Check Logs:**
   - Tomcat: `$CATALINA_HOME/logs/catalina.out`
   - PostgreSQL: `/opt/homebrew/var/log/postgresql@14.log`
   - Frontend: Check browser console (F12)

2. **Verify Services:**
   ```bash
   # PostgreSQL
   brew services list | grep postgresql
   
   # Tomcat
   curl http://localhost:8080
   
   # Frontend
   curl http://localhost:3000
   ```

3. **Review Documentation:**
   - Each tier has its own README with detailed instructions
   - Check DEPLOYMENT.md for deployment-specific issues

---

**You're all set! 🚀 The system should now be running smoothly.**