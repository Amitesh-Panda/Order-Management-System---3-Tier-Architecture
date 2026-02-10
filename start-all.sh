#!/bin/bash

# Complete Startup Script for Order Placement System
# This script starts all 3 tiers of the application

echo "🚀 Starting Order Placement System - 3-Tier Architecture"
echo "=========================================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Check PostgreSQL
echo "📊 Step 1: Checking Database (PostgreSQL)..."
if brew services list | grep -q "postgresql@14.*started"; then
    echo -e "${GREEN}✅ PostgreSQL is running${NC}"
else
    echo -e "${YELLOW}⚠️  PostgreSQL not running. Starting...${NC}"
    brew services start postgresql@14
    sleep 3
    echo -e "${GREEN}✅ PostgreSQL started${NC}"
fi

# Check if database exists
if psql -lqt | cut -d \| -f 1 | grep -qw order_placement_db; then
    echo -e "${GREEN}✅ Database 'order_placement_db' exists${NC}"
else
    echo -e "${YELLOW}⚠️  Creating database...${NC}"
    psql postgres -c "CREATE DATABASE order_placement_db;"
    psql -d order_placement_db -f database-tier/schema.sql
    echo -e "${GREEN}✅ Database created and schema loaded${NC}"
fi

echo ""

# Step 2: Set up Tomcat
echo "🔧 Step 2: Setting up Backend (Tomcat)..."

# Find Tomcat installation
if [ -d "/opt/homebrew/opt/tomcat@9/libexec" ]; then
    export CATALINA_HOME="/opt/homebrew/opt/tomcat@9/libexec"
elif [ -d "/usr/local/tomcat" ]; then
    export CATALINA_HOME="/usr/local/tomcat"
else
    echo -e "${RED}❌ Tomcat not found. Please install: brew install tomcat@9${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Tomcat found at: $CATALINA_HOME${NC}"

# Check if backend WAR exists
if [ ! -f "backend-tier/target/order-placement-backend.war" ]; then
    echo -e "${YELLOW}⚠️  Backend WAR not found. Building...${NC}"
    cd backend-tier
    mvn clean package
    cd ..
    echo -e "${GREEN}✅ Backend built successfully${NC}"
else
    echo -e "${GREEN}✅ Backend WAR file exists${NC}"
fi

# Deploy to Tomcat
echo "📦 Deploying backend to Tomcat..."
cp backend-tier/target/order-placement-backend.war $CATALINA_HOME/webapps/

# Start Tomcat
if [ -f "$CATALINA_HOME/bin/startup.sh" ]; then
    $CATALINA_HOME/bin/startup.sh
    echo -e "${GREEN}✅ Tomcat started${NC}"
    echo "⏳ Waiting for backend deployment (15 seconds)..."
    sleep 15
else
    echo -e "${RED}❌ Tomcat startup script not found${NC}"
    exit 1
fi

# Verify backend
echo "🔍 Verifying backend..."
if curl -s http://localhost:8080/order-placement-backend/api/orders > /dev/null; then
    echo -e "${GREEN}✅ Backend API is responding${NC}"
else
    echo -e "${YELLOW}⚠️  Backend might still be deploying. Check logs if issues persist.${NC}"
fi

echo ""

# Step 3: Start Frontend
echo "🎨 Step 3: Starting Frontend (React)..."
cd frontend-tier

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  Installing frontend dependencies...${NC}"
    npm install
    echo -e "${GREEN}✅ Dependencies installed${NC}"
fi

echo ""
echo "=========================================================="
echo -e "${GREEN}🎉 All tiers are starting!${NC}"
echo "=========================================================="
echo ""
echo "📊 Tier 1 - Database:  PostgreSQL running on port 5432"
echo "🔧 Tier 2 - Backend:   http://localhost:8080/order-placement-backend/api/orders"
echo "🎨 Tier 3 - Frontend:  Starting on http://localhost:3000"
echo ""
echo "=========================================================="
echo ""
echo "🌐 Opening frontend in a moment..."
echo "   If browser doesn't open, go to: http://localhost:3000"
echo ""
echo "📝 To stop the application:"
echo "   - Frontend: Press Ctrl+C in this terminal"
echo "   - Backend:  Run: $CATALINA_HOME/bin/shutdown.sh"
echo ""
echo "=========================================================="
echo ""

# Start frontend (this will keep running)
npm start

# Made with Bob
