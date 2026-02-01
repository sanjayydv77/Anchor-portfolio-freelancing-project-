#!/bin/bash

echo "🎬 Wedding Anchor Portfolio - Quick Start"
echo "========================================"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed!"
    echo ""
else
    echo "✅ Dependencies already installed"
    echo ""
fi

# Check if MongoDB is running (optional)
echo "⚠️  Make sure MongoDB is running!"
echo "   Windows: net start MongoDB"
echo "   Mac/Linux: sudo service mongod start"
echo ""

# Prompt user
echo "🚀 Ready to start the application?"
echo ""
echo "Choose an option:"
echo "1. Start Backend Only (Port 5000)"
echo "2. Start Frontend Only (Port 3000)"
echo "3. Start Both (Recommended)"
echo ""
read -p "Enter choice (1-3): " choice

case $choice in
    1)
        echo "Starting backend..."
        npm run server:dev
        ;;
    2)
        echo "Starting frontend..."
        npm run dev
        ;;
    3)
        echo "Starting both backend and frontend..."
        echo "Backend: http://localhost:5000"
        echo "Frontend: http://localhost:3000"
        echo ""
        # Start backend in background
        npm run server:dev &
        # Start frontend
        npm run dev
        ;;
    *)
        echo "Invalid choice. Exiting."
        exit 1
        ;;
esac
