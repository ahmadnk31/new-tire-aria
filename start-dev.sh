#!/bin/bash

# TyreMax Development Server Startup Script

echo "🚀 Starting TyreMax Development Servers..."
echo "========================================"

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        echo "⚠️  Port $1 is already in use"
        return 1
    else
        return 0
    fi
}

# Check if ports are available
echo "🔍 Checking ports..."
if ! check_port 3001; then
    echo "❌ Backend port 3001 is in use. Please stop the existing process."
    exit 1
fi

if ! check_port 8080; then
    echo "❌ Frontend port 8080 is in use. Please stop the existing process."
    exit 1
fi

echo "✅ Ports are available"

# Start backend server
echo "🔧 Starting backend server..."
cd backend && npm start &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend server
echo "🎨 Starting frontend server..."
cd ../frontend && npm run dev &
FRONTEND_PID=$!

echo ""
echo "🎉 Servers started successfully!"
echo "================================="
echo "🌐 Frontend: http://localhost:8080"
echo "🔗 Backend:  http://localhost:3001"
echo "📊 API Health: http://localhost:3001/health"
echo ""
echo "📝 To stop servers, press Ctrl+C"
echo ""

# Function to cleanup when script is interrupted
cleanup() {
    echo ""
    echo "🛑 Stopping servers..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ Servers stopped"
    exit 0
}

# Set trap to catch interrupt signal
trap cleanup SIGINT

# Wait for background processes
wait
