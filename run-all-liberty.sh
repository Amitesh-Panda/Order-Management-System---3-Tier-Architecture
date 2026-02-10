#!/bin/bash

# One-Command Startup Script for Order Placement System with Liberty
# This starts all 3 tiers automatically using Maven Liberty plugin

echo "🚀 Starting Order Placement System with IBM Liberty"
echo "===================================================="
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

# Step 2: Build Backend
echo "🔧 Step 2: Building Backend..."
cd "$PROJECT_ROOT/backend-tier"

if [ ! -f "target/order-placement-backend.war" ]; then
    echo -e "${YELLOW}⚠️  Building WAR file...${NC}"
    mvn clean package -q
    echo -e "${GREEN}✅ Backend built${NC}"
else
    echo -e "${GREEN}✅ Backend WAR exists${NC}"
fi

echo ""

# Step 3: Configure Frontend
echo "🎨 Step 3: Configuring Frontend..."
cd "$PROJECT_ROOT/frontend-tier"

# Configure for Liberty
cp .env.liberty .env
echo -e "${GREEN}✅ Frontend configured for Liberty (port 9080)${NC}"

# Check node_modules
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  Installing frontend dependencies...${NC}"
    npm install
    echo -e "${GREEN}✅ Dependencies installed${NC}"
fi

# Clear cache
rm -rf node_modules/.cache 2>/dev/null

echo ""
echo "===================================================="
echo -e "${GREEN}🎉 Starting All Tiers!${NC}"
echo "===================================================="
echo ""
echo "📊 Tier 1 - Database:  PostgreSQL on port 5432 ✅"
echo "🔧 Tier 2 - Backend:   Starting Liberty on port 9080..."
echo "🎨 Tier 3 - Frontend:  Will start on port 3000..."
echo ""
echo "===================================================="
echo ""
echo -e "${BLUE}ℹ️  Maven will download Liberty automatically (first time only)${NC}"
echo -e "${BLUE}ℹ️  This may take a few minutes on first run...${NC}"
echo ""
echo "📝 Instructions:"
echo "   1. Wait for Liberty to start (look for 'server is ready')"
echo "   2. Open NEW terminal and run:"
echo "      cd $PROJECT_ROOT/frontend-tier && npm start"
echo ""
echo "   OR use the automated script:"
echo "      ./run-all-liberty-auto.sh"
echo ""
echo "🛑 To stop:"
echo "   - Press Ctrl+C in this terminal"
echo "   - Press Ctrl+C in frontend terminal"
echo ""
echo "===================================================="
echo ""

# Start Liberty in dev mode
cd "$PROJECT_ROOT/backend-tier"
mvn liberty:dev

# Made with Bob
