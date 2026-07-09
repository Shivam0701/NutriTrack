#!/bin/bash

# NutriTrack Startup Script
# This script starts both backend and frontend servers

echo "🚀 Starting NutriTrack..."

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if MongoDB is running
echo -e "${BLUE}Checking MongoDB...${NC}"
if ! pgrep -x "mongod" > /dev/null; then
    echo -e "${RED}MongoDB is not running!${NC}"
    echo "Please start MongoDB first:"
    echo "  macOS: brew services start mongodb-community"
    echo "  Linux: sudo systemctl start mongod"
    echo "  Docker: docker run -d -p 27017:27017 --name nutritrack-mongo mongo"
    exit 1
fi
echo -e "${GREEN}✓ MongoDB is running${NC}"

# Check if .env files exist
if [ ! -f "backend/.env" ]; then
    echo -e "${RED}backend/.env not found!${NC}"
    echo "Please create backend/.env with required variables. See QUICKSTART.md"
    exit 1
fi

if [ ! -f "frontend/.env" ]; then
    echo -e "${RED}frontend/.env not found!${NC}"
    echo "Please create frontend/.env with VITE_API_URL. See QUICKSTART.md"
    exit 1
fi

echo -e "${GREEN}✓ Environment files found${NC}"

# Check if node_modules exist
if [ ! -d "backend/node_modules" ]; then
    echo -e "${BLUE}Installing backend dependencies...${NC}"
    cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
    echo -e "${BLUE}Installing frontend dependencies...${NC}"
    cd frontend && npm install --legacy-peer-deps && cd ..
fi

echo -e "${GREEN}✓ Dependencies installed${NC}"

# Start backend in background
echo -e "${BLUE}Starting backend server...${NC}"
cd backend
npm run dev > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

sleep 3

# Check if backend started successfully
if ! ps -p $BACKEND_PID > /dev/null; then
    echo -e "${RED}Failed to start backend!${NC}"
    echo "Check backend.log for errors"
    exit 1
fi

echo -e "${GREEN}✓ Backend started (PID: $BACKEND_PID)${NC}"

# Start frontend in background
echo -e "${BLUE}Starting frontend server...${NC}"
cd frontend
npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

sleep 3

# Check if frontend started successfully
if ! ps -p $FRONTEND_PID > /dev/null; then
    echo -e "${RED}Failed to start frontend!${NC}"
    echo "Check frontend.log for errors"
    kill $BACKEND_PID
    exit 1
fi

echo -e "${GREEN}✓ Frontend started (PID: $FRONTEND_PID)${NC}"

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}✅ NutriTrack is now running!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${BLUE}Frontend:${NC} http://localhost:5173"
echo -e "${BLUE}Backend:${NC}  http://localhost:5000"
echo ""
echo -e "${BLUE}Logs:${NC}"
echo "  Backend: tail -f backend.log"
echo "  Frontend: tail -f frontend.log"
echo ""
echo -e "${BLUE}To stop:${NC}"
echo "  kill $BACKEND_PID $FRONTEND_PID"
echo "  or press Ctrl+C and run: killall node"
echo ""
echo -e "${BLUE}Admin Login:${NC}"
echo "  Email: admin@nutritrack.com"
echo "  Password: admin123"
echo ""
echo "Happy tracking! 🎉"

# Save PIDs to file for easy cleanup
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

# Wait for user interrupt
wait
