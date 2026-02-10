#!/bin/bash

# Frontend Start Script
# This script starts the React development server

echo "🚀 Starting Order Placement Frontend..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "⚠️  node_modules not found. Installing dependencies..."
    npm install
    echo ""
fi

# Check if react-scripts is installed
if [ ! -f "node_modules/.bin/react-scripts" ]; then
    echo "❌ react-scripts not found. Installing dependencies..."
    npm install
    echo ""
fi

echo "✅ Starting development server..."
echo "📱 Frontend will be available at: http://localhost:3000"
echo "🔗 Make sure backend is running at: http://localhost:8080"
echo ""

npm start

# Made with Bob
