#!/bin/bash

# Start Order Placement System with IBM Liberty
# This uses Maven Liberty plugin - no manual Liberty installation needed!

echo "🚀 Starting Order Placement System with IBM Liberty"
echo "===================================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Step 1: Check PostgreSQL
echo "📊 Step 1: Checking Database (PostgreSQL)..."
if brew services list | grep -q "postgresql.*started"; then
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

# Step 2: Build Backend
echo "🔧 Step 2: Building Backend..."
cd backend-tier

if [ ! -f "target/order-placement-backend.war" ]; then
    echo -e "${YELLOW}⚠️  Building WAR file...${NC}"
    mvn clean package
    echo -e "${GREEN}✅ Backend built successfully${NC}"
else
    echo -e "${GREEN}✅ Backend WAR file exists${NC}"
fi

echo ""

# Step 3: Start Liberty
echo "🚀 Step 3: Starting IBM Liberty Server..."
echo -e "${BLUE}ℹ️  Maven will download Liberty automatically if not present${NC}"
echo -e "${BLUE}ℹ️  This may take a few minutes on first run...${NC}"
echo ""

echo "=========================================================="
echo -e "${GREEN}🎉 Starting Liberty in Development Mode${NC}"
echo "=========================================================="
echo ""
echo "📊 Tier 1 - Database:  PostgreSQL running on port 5432"
echo "🔧 Tier 2 - Backend:   http://localhost:9080/order-placement-backend/api/orders"
echo "🎨 Tier 3 - Frontend:  http://localhost:3000 (start separately)"
echo ""
echo "=========================================================="
echo ""
echo "📝 Commands:"
echo "   - Stop Liberty: Press Ctrl+C"
echo "   - Start Frontend: Open new terminal, cd frontend-tier, npm start"
echo "   - View logs: Check console output below"
echo ""
echo "🔍 Testing Backend:"
echo "   curl http://localhost:9080/order-placement-backend/api/orders"
echo ""
echo "=========================================================="
echo ""
echo -e "${YELLOW}⏳ Starting Liberty server...${NC}"
echo ""

# Start Liberty in dev mode (hot reload enabled)
mvn liberty:dev

# Note: liberty:dev runs in foreground and provides hot-reload
# Press Ctrl+C to stop

# Made with Bob
