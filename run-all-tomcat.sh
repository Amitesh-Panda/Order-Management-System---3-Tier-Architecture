#!/bin/bash

# One-Command Startup Script for Order Placement System with Tomcat
# This starts all 3 tiers automatically

echo "🚀 Starting Order Placement System with Tomcat"
echo "=============================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Project root
PROJECT_ROOT="/Users/amitesh/Desktop/order-placement-system"

# Step 1: Start PostgreSQL
echo "📊 Step 1: Starting PostgreSQL..."
if brew services list | grep -q "postgresql.*started"; then
    echo -e "${GREEN}✅ PostgreSQL is already running${NC}"
else
    brew services start postgresql@14
    sleep 3
    echo -e "${GREEN}✅ PostgreSQL started${NC}"
fi

# Check/create database
if psql -lqt | cut -d \| -f 1 | grep -qw order_placement_db; then
    echo -e "${GREEN}✅ Database exists${NC}"
else
    echo -e "${YELLOW}⚠️  Creating database...${NC}"
    psql postgres -c "CREATE DATABASE order_placement_db;"
    psql -d order_placement_db -f "$PROJECT_ROOT/database-tier/schema.sql"
    echo -e "${GREEN}✅ Database created${NC}"
fi

echo ""

# Step 2: Deploy Backend to Tomcat
echo "🔧 Step 2: Deploying Backend to Tomcat..."

# Check Tomcat
if [ -z "$CATALINA_HOME" ]; then
    if [ -d "/opt/homebrew/opt/tomcat@9/libexec" ]; then
        export CATALINA_HOME="/opt/homebrew/opt/tomcat@9/libexec"
    else
        echo -e "${RED}❌ Tomcat not found. Please install: brew install tomcat@9${NC}"
        exit 1
    fi
fi

echo -e "${GREEN}✅ Tomcat found at: $CATALINA_HOME${NC}"

# Build if needed
if [ ! -f "$PROJECT_ROOT/backend-tier/target/order-placement-backend.war" ]; then
    echo -e "${YELLOW}⚠️  Building backend...${NC}"
    cd "$PROJECT_ROOT/backend-tier"
    mvn clean package -q
    echo -e "${GREEN}✅ Backend built${NC}"
fi

# Deploy to Tomcat
echo "📦 Deploying to Tomcat..."
cp "$PROJECT_ROOT/backend-tier/target/order-placement-backend.war" "$CATALINA_HOME/webapps/"

# Start Tomcat
$CATALINA_HOME/bin/startup.sh
echo -e "${GREEN}✅ Tomcat started${NC}"
echo "⏳ Waiting for backend deployment (15 seconds)..."
sleep 15

# Verify backend
if curl -s http://localhost:8080/order-placement-backend/api/orders > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Backend API is responding${NC}"
else
    echo -e "${YELLOW}⚠️  Backend might still be deploying...${NC}"
fi

echo ""

# Step 3: Configure and Start Frontend
echo "🎨 Step 3: Starting Frontend..."
cd "$PROJECT_ROOT/frontend-tier"

# Configure for Tomcat
cp .env.tomcat .env
echo -e "${GREEN}✅ Frontend configured for Tomcat${NC}"

# Check node_modules
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  Installing frontend dependencies...${NC}"
    npm install
    echo -e "${GREEN}✅ Dependencies installed${NC}"
fi

# Clear cache
rm -rf node_modules/.cache 2>/dev/null

echo ""
echo "=============================================="
echo -e "${GREEN}🎉 All tiers are starting!${NC}"
echo "=============================================="
echo ""
echo "📊 Tier 1 - Database:  PostgreSQL on port 5432"
echo "🔧 Tier 2 - Backend:   http://localhost:8080/order-placement-backend/api/orders"
echo "🎨 Tier 3 - Frontend:  http://localhost:3000 (opening now...)"
echo ""
echo "=============================================="
echo ""
echo "📝 To stop the application:"
echo "   - Frontend: Press Ctrl+C"
echo "   - Backend:  $CATALINA_HOME/bin/shutdown.sh"
echo ""
echo "🧪 Test backend: curl http://localhost:8080/order-placement-backend/api/orders"
echo ""
echo "=============================================="
echo ""

# Start frontend (this will keep running)
npm start

# Made with Bob
