# NutriTrack Startup Script for Windows
# PowerShell script to start both backend and frontend servers

Write-Host "🚀 Starting NutriTrack..." -ForegroundColor Cyan

# Check if MongoDB is running
Write-Host "Checking MongoDB..." -ForegroundColor Blue
$mongoProcess = Get-Process mongod -ErrorAction SilentlyContinue
if (-not $mongoProcess) {
    Write-Host "❌ MongoDB is not running!" -ForegroundColor Red
    Write-Host "Please start MongoDB first:"
    Write-Host "  - Start MongoDB service from Services panel, or"
    Write-Host "  - Run: net start MongoDB"
    exit 1
}
Write-Host "✓ MongoDB is running" -ForegroundColor Green

# Check if .env files exist
if (-not (Test-Path "backend\.env")) {
    Write-Host "❌ backend\.env not found!" -ForegroundColor Red
    Write-Host "Please create backend\.env with required variables. See QUICKSTART.md"
    exit 1
}

if (-not (Test-Path "frontend\.env")) {
    Write-Host "❌ frontend\.env not found!" -ForegroundColor Red
    Write-Host "Please create frontend\.env with VITE_API_URL. See QUICKSTART.md"
    exit 1
}

Write-Host "✓ Environment files found" -ForegroundColor Green

# Check if node_modules exist
if (-not (Test-Path "backend\node_modules")) {
    Write-Host "Installing backend dependencies..." -ForegroundColor Blue
    Set-Location backend
    npm install
    Set-Location ..
}

if (-not (Test-Path "frontend\node_modules")) {
    Write-Host "Installing frontend dependencies..." -ForegroundColor Blue
    Set-Location frontend
    npm install --legacy-peer-deps
    Set-Location ..
}

Write-Host "✓ Dependencies installed" -ForegroundColor Green

# Start backend in new window
Write-Host "Starting backend server..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm run dev" -WindowStyle Normal

Start-Sleep -Seconds 5

# Start frontend in new window
Write-Host "Starting frontend server..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev" -WindowStyle Normal

Start-Sleep -Seconds 3

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "✅ NutriTrack is now running!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend: " -NoNewline -ForegroundColor Blue
Write-Host "http://localhost:5173"
Write-Host "Backend:  " -NoNewline -ForegroundColor Blue
Write-Host "http://localhost:5000"
Write-Host ""
Write-Host "Admin Login:" -ForegroundColor Blue
Write-Host "  Email: admin@nutritrack.com"
Write-Host "  Password: admin123"
Write-Host ""
Write-Host "To stop: Close the PowerShell windows or press Ctrl+C in each window" -ForegroundColor Yellow
Write-Host ""
Write-Host "Happy tracking! 🎉" -ForegroundColor Cyan
