# NutriTrack - Advanced 3D Nutrition Tracking Application

A modern, full-stack MERN nutrition tracking application featuring stunning 3D visualizations, glassmorphism UI, and production-ready optimizations.

![NutriTrack](https://img.shields.io/badge/NutriTrack-3D%20Nutrition%20Tracker-22c55e?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)
![Three.js](https://img.shields.io/badge/Three.js-3D%20Graphics-000?style=flat-square&logo=three.js)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?style=flat-square&logo=mongodb)

## 🎨 What's New in This Version

### Frontend Enhancements
- ✨ **3D Visualizations** - Interactive Three.js macro spheres with React Three Fiber
- 🎭 **Glassmorphism UI** - Modern frosted glass design with backdrop blur effects
- 🌌 **Animated Backgrounds** - Dynamic 3D floating spheres on landing pages
- 🎬 **Smooth Animations** - Framer Motion for fluid page transitions and interactions
- 📊 **Enhanced Charts** - Weekly trend lines, pie charts, and interactive bar charts
- 🎨 **Dark Theme** - Professional dark gradient theme throughout
- 📱 **Fully Responsive** - Mobile-first design with touch-optimized interactions

### Backend Optimizations
- 🔒 **Enhanced Security** - Helmet.js for HTTP headers, rate limiting for auth endpoints
- ⚡ **Performance** - Compression middleware, aggregation pipelines for stats
- 📈 **New Endpoints** - Weekly trends API for 7-day nutrition analytics
- 🛡️ **Input Validation** - Express validator for all user inputs
- 📝 **Better Logging** - Morgan for comprehensive request logging
- 🔐 **Improved CORS** - Configurable origin whitelist

## 🚀 Features

### Customer Features
- 🔐 User registration and authentication with JWT
- 🔍 Smart food search (MongoDB + External API fallback)
- 📏 Dynamic quantity input with unit selection (grams/pieces)
- 🧮 Real-time nutrition calculation (per 100g standardized values)
- 💾 Save daily food intake with timestamps
- 📊 Interactive dashboard with:
  - 3D macro visualization spheres
  - Pie charts for macro distribution
  - Weekly trend line charts
  - Daily calorie and macro tracking
- 🗑️ Delete and manage food logs
- 📅 Date-based filtering and analytics

### Admin Features
- 🔐 Separate admin authentication
- 📊 Comprehensive dashboard with statistics:
  - Total foods, users, logs
  - Today's activity metrics
- ➕ CRUD operations for food items (per 100g values)
- 👁️ View all user food logs (read-only)
- 📝 Full food database management
- 🎨 Glassmorphism admin interface

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Lightning-fast build tool
- **Three.js + React Three Fiber** - 3D graphics rendering
- **@react-three/drei** - Useful Three.js helpers
- **Framer Motion** - Fluid animations
- **Recharts** - Beautiful data visualizations
- **Tailwind CSS** - Utility-first styling
- **Axios** - HTTP client
- **React Router** - Client-side routing

### Backend
- **Node.js + Express** - RESTful API server
- **MongoDB + Mongoose** - NoSQL database with ODM
- **JWT** - Secure authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security headers
- **express-rate-limit** - API rate limiting
- **compression** - Response compression
- **morgan** - HTTP request logging
- **cors** - Cross-origin resource sharing

## 📐 Architecture

### Data Models
All nutrition values are standardized **per 100 grams** in the database, ensuring accurate calculations regardless of quantity.

**User Model**
- name, email (unique), password (hashed)
- role: CUSTOMER | ADMIN

**Food Model**
- name, description
- Nutrition (per 100g): calories, protein, carbs, fat, fiber, sugar, sodium
- source: MANUAL | API
- isActive: boolean (soft delete)

**FoodLog Model**
- user (ref), food (ref), foodName (denormalized)
- quantity, unit (grams/pieces)
- Calculated nutrition: calories, protein, carbs, fat, fiber, sugar, sodium
- date (timestamp)

### Calculation Logic
```javascript
nutrition = (per100gValue × userQuantity) / 100
```

## 🔌 API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new customer
- `POST /login` - Login (returns JWT token)
- `GET /me` - Get current user (protected)

### Food Management (`/api/foods`)
- `GET /search?query=<term>` - Search foods (MongoDB → API fallback)
- `GET /:id` - Get food by ID
- `POST /calculate` - Calculate nutrition for quantity (protected)

### Food Logs (`/api/food-logs`) - All protected
- `POST /` - Create food log entry
- `GET /` - Get user's logs (filterable by date)
- `GET /stats` - Get daily nutrition totals
- `GET /trends?days=7` - Get weekly nutrition trends **NEW**
- `DELETE /:id` - Delete food log

### Admin (`/api/admin`) - Admin only
- `GET /stats` - Dashboard statistics
- `GET /foods` - List all foods (paginated)
- `POST /foods` - Create food item
- `PUT /foods/:id` - Update food item
- `DELETE /foods/:id` - Soft delete food
- `GET /food-logs` - View all logs (paginated)
- `GET /users` - Get all customers

## 🚀 Quick Start

### Prerequisites
- **Node.js** v14+ (v18+ recommended)
- **MongoDB** (local or Atlas)
- **npm** or **yarn**

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/nutritrack.git
cd nutritrack
```

2. **Backend Setup**
```bash
cd backend
npm install

# Create .env file
cat > .env << EOL
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutritrack
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
NODE_ENV=development

# Optional: Edamam API for external food data
NUTRITION_API_ID=your_edamam_app_id
NUTRITION_API_KEY=your_edamam_api_key
EOL

# Start MongoDB (if local)
# macOS: brew services start mongodb-community
# Linux: sudo systemctl start mongod

# Start backend
npm run dev
```

Backend runs on `http://localhost:5000`

**Default Admin Account** (auto-seeded):
- Email: `admin@nutritrack.com`
- Password: `admin123`

3. **Frontend Setup**
```bash
cd frontend
npm install

# Create .env file
cat > .env << EOL
VITE_API_URL=http://localhost:5000/api
EOL

# Start frontend
npm run dev
```

Frontend runs on `http://localhost:5173`

## 🎯 Usage

1. **Landing Page** - Visit `http://localhost:5173`
2. **Customer Registration** - Create account or login
3. **Search Food** - Find food items with smart search
4. **Log Meals** - Enter quantities and save to food log
5. **View Dashboard** - Explore 3D visualizations and trends
6. **Admin Panel** - Login as admin to manage food database

## 📁 Project Structure

```
NutriTrack/
├── backend/
│   ├── controllers/         # Business logic
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── foodController.js
│   │   └── foodLogController.js
│   ├── middleware/          # Auth & validation
│   │   └── auth.js
│   ├── models/             # MongoDB schemas
│   │   ├── Food.js
│   │   ├── FoodLog.js
│   │   └── User.js
│   ├── routes/             # API routes
│   ├── services/           # External APIs
│   ├── utils/              # Helper functions
│   └── server.js           # Entry point
│
└── frontend/
    ├── src/
    │   ├── components/     # Reusable components
    │   │   ├── AnimatedBackground.jsx    # 3D background
    │   │   ├── MacroSphere3D.jsx         # 3D macro visualization
    │   │   ├── PrivateRoute.jsx
    │   │   └── AdminRoute.jsx
    │   ├── context/        # React Context
    │   │   └── AuthContext.jsx
    │   ├── pages/          # Route pages
    │   │   ├── LandingPage.jsx           # 3D hero landing
    │   │   ├── CustomerDashboard.jsx     # Enhanced with 3D
    │   │   ├── FoodSearch.jsx            # Glassmorphism UI
    │   │   ├── AdminDashboard.jsx        # Modern admin UI
    │   │   └── [auth pages]
    │   ├── services/       # API client
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css       # Global styles + Inter font
    └── [config files]
```

## 🔒 Security Features

- ✅ JWT token authentication
- ✅ Password hashing with bcrypt (10 rounds)
- ✅ Helmet.js security headers
- ✅ Rate limiting (200 req/15min global, 20 req/15min auth)
- ✅ CORS whitelist configuration
- ✅ Input validation and sanitization
- ✅ MongoDB injection protection
- ✅ XSS protection via Helmet
- ✅ Request payload size limits (10kb)

## ⚡ Performance Optimizations

- ✅ Compression middleware for responses
- ✅ MongoDB aggregation pipelines for stats
- ✅ Efficient indexes on User, Food, FoodLog
- ✅ Lean queries for read-only operations
- ✅ Frontend code splitting with Vite
- ✅ Optimized 3D rendering with React Three Fiber
- ✅ Debounced search with 500ms delay
- ✅ Lazy loading for routes

## 🎨 UI/UX Highlights

- 🌌 **Dark Gradient Theme** - Professional dark mode design
- 💎 **Glassmorphism** - Frosted glass cards and navigation
- 🎭 **3D Graphics** - Interactive Three.js visualizations
- ✨ **Smooth Animations** - Framer Motion micro-interactions
- 📱 **Mobile Responsive** - Touch-optimized for all devices
- 🎨 **Custom Scrollbars** - Styled to match theme
- 🔤 **Inter Font** - Modern, clean typography
- 🎯 **Intuitive Navigation** - Clear information hierarchy

## 🌐 Environment Variables

### Backend `.env`
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutritrack
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000,http://localhost:5173
NODE_ENV=development
NUTRITION_API_ID=optional_edamam_id
NUTRITION_API_KEY=optional_edamam_key
```

### Frontend `.env`
```env
VITE_API_URL=http://localhost:5000/api
```

## 📦 Build for Production

### Backend
```bash
cd backend
npm start  # Use PM2 or similar for production
```

### Frontend
```bash
cd frontend
npm run build
npm run preview  # Test production build locally
```

Serve the `dist/` folder with nginx, Apache, or any static hosting.

## 🔍 Sample Data Flow

1. User searches "apple" → Frontend debounces → API searches MongoDB
2. If not found → Backend calls Edamam API → Normalizes data → Stores in DB
3. User selects apple, enters 150g → Backend calculates: `(52 * 150) / 100 = 78 cal`
4. User saves → FoodLog created with calculated values
5. Dashboard aggregates logs → Shows 3D visualization + trends

## 🐛 Known Limitations

- Email verification not implemented
- Password reset flow not available
- No meal planning features
- No export to CSV/PDF
- No barcode scanning
- Limited to single date view (trends show 7 days max)

## 🚀 Future Enhancements

- [ ] Email verification on signup
- [ ] Password reset flow
- [ ] Meal planning and templates
- [ ] Goal setting (calorie/macro targets)
- [ ] Export data (CSV, PDF)
- [ ] Barcode scanning with camera
- [ ] Social features (share meals)
- [ ] Mobile app (React Native)
- [ ] Progressive Web App (PWA)
- [ ] Multi-language support

## 🤝 Contributing

Contributions welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

ISC License - See LICENSE file for details

## 👥 Author

Built with ❤️ by the NutriTrack Team

## 📧 Support

For issues or questions:
- Open an issue on GitHub
- Email: support@nutritrack.com (example)

---

**⭐ Star this repo if you find it helpful!**

**🔗 Demo**: [Live Demo](https://nutritrack-demo.com) (Coming soon)

**📖 Documentation**: [API Docs](https://nutritrack-docs.com) (Coming soon)
