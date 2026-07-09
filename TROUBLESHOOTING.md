# 🔧 NutriTrack Troubleshooting Guide

Common issues and their solutions.

## Table of Contents
- [Installation Issues](#installation-issues)
- [MongoDB Issues](#mongodb-issues)
- [Backend Issues](#backend-issues)
- [Frontend Issues](#frontend-issues)
- [3D Graphics Issues](#3d-graphics-issues)
- [Authentication Issues](#authentication-issues)
- [Performance Issues](#performance-issues)

---

## Installation Issues

### npm install fails

**Problem:** Dependencies fail to install

**Solutions:**

1. **Clear npm cache:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

2. **Use legacy peer deps (frontend):**
```bash
npm install --legacy-peer-deps
```

3. **Update Node.js:**
```bash
node --version  # Should be v14+, v18+ recommended
# Download from: https://nodejs.org/
```

4. **Check npm registry:**
```bash
npm config get registry
# Should be: https://registry.npmjs.org/
# If not: npm config set registry https://registry.npmjs.org/
```

### Permission errors on Linux/macOS

**Problem:** EACCES errors during install

**Solution:**
```bash
# Option 1: Fix npm permissions (recommended)
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bashrc
source ~/.bashrc

# Option 2: Use nvm (better)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
```

---

## MongoDB Issues

### MongoDB not starting

**Problem:** Can't connect to MongoDB

**Solutions:**

**macOS (Homebrew):**
```bash
# Check status
brew services list | grep mongodb

# Start MongoDB
brew services start mongodb-community

# If still fails, try reinstalling
brew uninstall mongodb-community
brew install mongodb-community
brew services start mongodb-community
```

**Linux (systemd):**
```bash
# Check status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod

# Enable auto-start
sudo systemctl enable mongod

# Check logs
sudo journalctl -u mongod
```

**Windows:**
```powershell
# Check if service exists
Get-Service -Name MongoDB

# Start service
net start MongoDB

# If not installed as service, run manually
"C:\Program Files\MongoDB\Server\6.0\bin\mongod.exe" --dbpath="C:\data\db"
```

**Docker Alternative:**
```bash
docker run -d -p 27017:27017 --name nutritrack-mongo mongo:latest
```

### Connection string issues

**Problem:** `MONGODB_URI` not working

**Check:**
```bash
# Default local: mongodb://localhost:27017/nutritrack

# With auth:
mongodb://username:password@localhost:27017/nutritrack

# MongoDB Atlas:
mongodb+srv://username:password@cluster.mongodb.net/nutritrack

# Test connection
mongosh "mongodb://localhost:27017/nutritrack"
```

### Database not found

**Problem:** Database empty after starting

**Solution:**
- MongoDB creates database on first write
- Just use the app, database will be created automatically
- Admin user is seeded on first backend start

---

## Backend Issues

### Port already in use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions:**

**Linux/macOS:**
```bash
# Find process on port 5000
lsof -i :5000

# Kill process
kill -9 <PID>

# Or kill all node processes
killall node
```

**Windows:**
```powershell
# Find process
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F
```

**Alternative:** Change port in `backend/.env`:
```env
PORT=5001
```

### JWT_SECRET error

**Problem:** `JWT_SECRET is not defined`

**Solution:**
Create `backend/.env` with:
```env
JWT_SECRET=your_long_random_secret_here_change_in_production
```

### CORS errors

**Problem:** `Access to XMLHttpRequest blocked by CORS policy`

**Solutions:**

1. **Check CORS_ORIGIN in backend/.env:**
```env
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
```

2. **Make sure frontend URL matches:**
Frontend is running on `http://localhost:5173` (Vite default)

3. **Restart backend after changing .env**

### Admin not seeded

**Problem:** Can't login with default admin credentials

**Solution:**
```bash
# Check MongoDB
mongosh nutritrack
db.users.find({ email: "admin@nutritrack.com" })

# If not found, recreate:
# Delete old user
db.users.deleteOne({ email: "admin@nutritrack.com" })

# Restart backend (will seed again)
npm run dev
```

### Rate limiting too strict

**Problem:** Getting "Too many requests" errors

**Temporary solution:** Increase limits in `backend/server.js`:
```javascript
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,  // Increase from 200
  // ...
});
```

---

## Frontend Issues

### Blank white screen

**Problem:** Nothing renders, white screen

**Solutions:**

1. **Check browser console (F12)**
   - Look for JavaScript errors
   - Red errors indicate what's broken

2. **Check .env file exists:**
```bash
# frontend/.env should exist with:
VITE_API_URL=http://localhost:5000/api
```

3. **Rebuild:**
```bash
cd frontend
rm -rf node_modules dist .vite
npm install --legacy-peer-deps
npm run dev
```

4. **Check port:**
Frontend should be on `http://localhost:5173`, not 3000

### Vite not found

**Problem:** `vite: command not found`

**Solution:**
```bash
cd frontend
npm install vite --save-dev
# or
npx vite
```

### Environment variables not working

**Problem:** `import.meta.env.VITE_API_URL` is undefined

**Solutions:**

1. **Restart Vite dev server** - .env changes require restart
2. **Check variable name** - Must start with `VITE_`
3. **Check file location** - Must be `frontend/.env`, not root

### Styles not applying

**Problem:** Tailwind classes not working

**Solutions:**

1. **Check postcss.config.js exists:**
```javascript
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

2. **Check tailwind.config.js content:**
```javascript
content: [
  "./index.html",
  "./src/**/*.{js,ts,jsx,tsx}",
],
```

3. **Restart dev server**

---

## 3D Graphics Issues

### 3D not rendering

**Problem:** Black screen where 3D should be

**Solutions:**

1. **Check browser support:**
   - Chrome/Firefox: Full support
   - Safari: Limited WebGL support
   - Try different browser

2. **Check console for WebGL errors:**
   - F12 → Console tab
   - Look for "WebGL" errors

3. **Update graphics drivers**

4. **Enable hardware acceleration:**
   - Chrome: chrome://settings → Advanced → System
   - Enable "Use hardware acceleration when available"

5. **Check Three.js loaded:**
```javascript
// Open browser console (F12)
import.meta.env
// Should show Vite environment
```

### 3D too slow / laggy

**Problem:** 3D animations stuttering

**Solutions:**

1. **Reduce quality in MacroSphere3D.jsx:**
```javascript
<sphereGeometry args={[1, 16, 16]} />  // Lower from 32
```

2. **Disable auto-rotate:**
```javascript
<OrbitControls enableZoom={false} autoRotate={false} />
```

3. **Close other browser tabs**

4. **Use Chrome (better WebGL performance)**

### OrbitControls not working

**Problem:** Can't rotate 3D objects

**Check:**
- Make sure `@react-three/drei` is installed
- Try clicking and dragging on the 3D element
- Check console for errors

---

## Authentication Issues

### Can't login

**Problem:** Login fails with correct credentials

**Solutions:**

1. **Check backend is running:**
```bash
curl http://localhost:5000/api/health
# Should return: {"status":"OK"}
```

2. **Check credentials:**
```javascript
// Customer: Use your registered email/password
// Admin: admin@nutritrack.com / admin123
```

3. **Check browser console:**
   - F12 → Network tab
   - Look at login request
   - Check response status and body

4. **Clear localStorage:**
```javascript
// Browser console (F12)
localStorage.clear()
location.reload()
```

### Token expired

**Problem:** Logged out unexpectedly

**Solution:**
- Default expiry is 7 days
- Login again
- Increase JWT_EXPIRE in `backend/.env`:
```env
JWT_EXPIRE=30d
```

### Admin can't access admin dashboard

**Problem:** Redirected to login

**Check:**
- Logged in with admin credentials?
- Role is 'ADMIN' in response?
- Check browser console for errors

---

## Performance Issues

### Slow API responses

**Problem:** Requests take too long

**Solutions:**

1. **Check MongoDB indexes:**
```javascript
// Connect to MongoDB
mongosh nutritrack

// Check indexes
db.foods.getIndexes()
db.foodlogs.getIndexes()

// Should have text index on foods:
db.foods.createIndex({ name: "text" })

// Should have compound index on foodlogs:
db.foodlogs.createIndex({ user: 1, date: -1 })
```

2. **Enable compression** (already done in this version)

3. **Check MongoDB is on same machine** - Remote MongoDB is slower

### High memory usage

**Problem:** Node process using too much RAM

**Solutions:**

1. **Check for memory leaks:**
```bash
# Use nodemon with --inspect
nodemon --inspect server.js

# Connect Chrome DevTools
# chrome://inspect
```

2. **Limit result sizes:**
   - Already limited to 50 items
   - Add more aggressive pagination

### Slow page loads

**Problem:** Frontend takes long to load

**Solutions:**

1. **Build for production:**
```bash
cd frontend
npm run build
npm run preview
```

2. **Check network tab:**
   - F12 → Network
   - Look for large files
   - Check total load time

3. **Use production build** - dev mode is slower

---

## Common Error Messages

### "Cannot read property 'map' of undefined"

**Cause:** Data not loaded yet, trying to map over undefined array

**Solution:** Add loading state or optional chaining:
```javascript
{foodLogs?.map((log) => ...)}
// or
{loading ? <Loading /> : foodLogs.map((log) => ...)}
```

### "Unexpected token '<'"

**Cause:** Backend returned HTML (error page) instead of JSON

**Solution:** Check backend is running and returning JSON

### "Network Error"

**Cause:** Backend not reachable

**Solution:**
1. Check backend is running: `curl http://localhost:5000/api/health`
2. Check VITE_API_URL in frontend/.env
3. Check CORS settings in backend

### "ValidationError: Path X is required"

**Cause:** Missing required field in Mongoose model

**Solution:** Provide all required fields in request

---

## Still Having Issues?

### Debug Steps

1. **Check all services are running:**
```bash
# MongoDB
mongosh --eval "db.version()"

# Backend
curl http://localhost:5000/api/health

# Frontend
curl http://localhost:5173
```

2. **Check logs:**
```bash
# Backend logs (if using start.sh)
tail -f backend.log

# Frontend logs
tail -f frontend.log
```

3. **Clear everything and restart:**
```bash
# Backend
cd backend
rm -rf node_modules package-lock.json
npm install
npm run dev

# Frontend
cd frontend
rm -rf node_modules package-lock.json dist .vite
npm install --legacy-peer-deps
npm run dev

# MongoDB
mongosh nutritrack --eval "db.dropDatabase()"
# Restart backend (will reseed admin)
```

### Get Help

1. **Check documentation:**
   - README.md
   - QUICKSTART.md
   - CONTRIBUTING.md

2. **Search issues:**
   - GitHub Issues
   - Stack Overflow

3. **Open an issue:**
   - Include error messages
   - Include steps to reproduce
   - Include environment details

4. **Provide context:**
```bash
# Include in issue report
node --version
npm --version
mongod --version
uname -a  # or `systeminfo` on Windows
```

---

## Prevention Tips

✅ **Always use .env files** - Never hardcode secrets
✅ **Restart servers after .env changes**
✅ **Keep dependencies updated** - `npm outdated`, `npm update`
✅ **Check browser console** - Errors show here first
✅ **Use version control** - Git to track changes
✅ **Read error messages** - They usually tell you what's wrong
✅ **Test incrementally** - Don't make many changes at once
✅ **Keep MongoDB running** - Start it before backend

Happy debugging! 🐛🔨
