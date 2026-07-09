# 🚀 NutriTrack Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites Check

```bash
node --version  # Should be v14+ (v18+ recommended)
npm --version   # Should be 6+
mongod --version  # MongoDB should be installed
```

## 1. Clone & Install

```bash
# Clone (or you're already in the directory)
cd nutritrack

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

## 2. Start MongoDB

**macOS (Homebrew)**:
```bash
brew services start mongodb-community
```

**Linux**:
```bash
sudo systemctl start mongod
```

**Windows**:
MongoDB should start automatically as a service after installation.

**Docker Alternative**:
```bash
docker run -d -p 27017:27017 --name nutritrack-mongo mongo:latest
```

## 3. Configure Environment

**Backend** (`backend/.env`):
```bash
cd backend
cat > .env << 'EOF'
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutritrack
JWT_SECRET=my_super_secret_jwt_key_change_this_in_production_123456
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
NODE_ENV=development
EOF
```

**Frontend** (`frontend/.env`):
```bash
cd ../frontend
cat > .env << 'EOF'
VITE_API_URL=http://localhost:5000/api
EOF
```

## 4. Start Both Servers

**Option A: Two Terminals**

Terminal 1 (Backend):
```bash
cd backend
npm run dev
# ✅ Server running on port 5000
# ✅ MongoDB connected
# ✅ Admin account seeded
```

Terminal 2 (Frontend):
```bash
cd frontend
npm run dev
# ✅ Vite dev server running on http://localhost:5173
```

**Option B: Using tmux/screen (Unix/macOS/Linux)**
```bash
# Terminal 1
tmux new -s nutritrack
cd backend && npm run dev

# Press Ctrl+B then C (create new window)
cd frontend && npm run dev

# Press Ctrl+B then P (switch between windows)
```

## 5. Access the Application

🌐 **Frontend**: http://localhost:5173
🔧 **Backend API**: http://localhost:5000/api/health

## 6. Login & Test

### Customer Account
1. Go to http://localhost:5173
2. Click "Get Started Free" or "Register"
3. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
4. You'll be logged in automatically!

### Admin Account (Pre-seeded)
1. Click "Admin Login"
2. Use credentials:
   - Email: `admin@nutritrack.com`
   - Password: `admin123`
3. Access admin dashboard

## 7. Quick Feature Tour

**Customer Flow**:
1. Search for food: "apple" or "chicken"
2. Select item and enter quantity (e.g., 150 grams)
3. Click "Calculate Nutrition"
4. Click "Save to Food Log"
5. Go to Dashboard to see:
   - 3D macro visualization
   - Daily stats
   - Weekly trends

**Admin Flow**:
1. View statistics (total foods, users, logs)
2. Go to "Manage Foods" tab
3. Click "+ Add Food"
4. Fill nutrition values (per 100g)
5. View all user logs in "Food Logs" tab

## 🐛 Troubleshooting

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
mongosh  # Should connect without errors

# If not running:
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod
```

### Port Already in Use
```bash
# Backend (5000)
lsof -i :5000  # Find process
kill -9 <PID>  # Kill it

# Frontend (5173)
lsof -i :5173
kill -9 <PID>
```

### Dependencies Issues
```bash
# Clear and reinstall
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### CORS Errors
Make sure `CORS_ORIGIN` in backend `.env` includes `http://localhost:5173`

### 3D Not Rendering
- Check browser console for WebGL errors
- Try Chrome/Firefox (Safari has limited WebGL support)
- Update graphics drivers

## 📝 Next Steps

1. **Add Sample Foods**: Login as admin and add 5-10 common foods
2. **Test Calculations**: Search and log meals as customer
3. **Explore 3D**: Interact with the 3D macro spheres on dashboard
4. **Check Trends**: Log meals for multiple days to see weekly trends

## 🎓 Learning Resources

- **MongoDB Tutorial**: https://docs.mongodb.com/manual/tutorial/
- **React Three Fiber**: https://docs.pmnd.rs/react-three-fiber
- **Recharts Examples**: https://recharts.org/en-US/examples
- **Tailwind CSS**: https://tailwindcss.com/docs

## 📚 API Testing

Use curl or Postman:

```bash
# Health check
curl http://localhost:5000/api/health

# Register user
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test2@example.com","password":"test123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

## 🎉 You're All Set!

Enjoy tracking your nutrition with beautiful 3D visualizations!

Need help? Check the main README.md or open an issue on GitHub.
