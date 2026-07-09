# Changelog

All notable changes to the NutriTrack project are documented here.

## [2.0.0] - 2024 - Complete 3D Overhaul

### 🎨 Frontend - Major UI/UX Redesign

#### Added
- ✨ **3D Visualizations**
  - Interactive Three.js macro spheres using React Three Fiber
  - Animated 3D floating background spheres on landing and auth pages
  - Real-time rotating 3D macro visualization on dashboard
  - OrbitControls for user interaction with 3D elements

- 🎭 **Glassmorphism Design**
  - Frosted glass effect on all cards and navigation bars
  - Backdrop blur effects throughout the application
  - Transparent borders with subtle white overlays
  - Dark gradient theme (dark-900 to dark-700)

- 🎬 **Advanced Animations**
  - Framer Motion for smooth page transitions
  - Hover scale effects on interactive elements
  - Slide-up and fade-in animations for content
  - Pulse and glow effects for CTAs
  - Float animations for feature cards

- 📊 **Enhanced Data Visualization**
  - Weekly trend line charts (7-day nutrition analytics)
  - Improved pie charts with tooltips
  - Responsive bar charts for macro breakdown
  - Tab-based interface for Today vs Weekly views

- 🎨 **Visual Improvements**
  - Inter font family for modern typography
  - Gradient text effects for headings
  - Custom styled scrollbars
  - Emoji icons throughout for better visual communication
  - Consistent color palette with primary green gradients
  - Smooth transitions on all interactive elements

#### Changed
- 🔄 Complete redesign of LandingPage with 3D hero
- 🔄 CustomerDashboard now features 3D macro spheres
- 🔄 FoodSearch with glassmorphism and smooth animations
- 🔄 All auth pages (Login/Register/AdminLogin) with animated backgrounds
- 🔄 AdminDashboard with modern glass cards and improved tables
- 🔄 Tailwind config extended with custom animations and dark theme colors
- 🔄 Global CSS with Inter font, custom scrollbars, and selection styles

#### Technical
- 📦 Added dependencies:
  - `@react-three/fiber@^8.15.0` - React renderer for Three.js
  - `@react-three/drei@^9.88.0` - Useful Three.js helpers
  - `three@^0.159.0` - 3D graphics library
  - `framer-motion@^10.16.0` - Animation library

### ⚡ Backend - Performance & Security Optimizations

#### Added
- 🔒 **Enhanced Security**
  - Helmet.js for secure HTTP headers
  - Rate limiting middleware (200 req/15min global)
  - Stricter auth rate limiting (20 req/15min for login/register)
  - Configurable CORS whitelist
  - Request payload size limits (10kb)

- 📈 **New API Endpoints**
  - `GET /api/food-logs/trends?days=7` - Weekly nutrition trends
  - Aggregation-based daily stats for better performance

- 📝 **Logging & Monitoring**
  - Morgan for comprehensive HTTP request logging
  - Environment-aware logging (disabled in test mode)
  - Better error messages in development vs production

- ⚡ **Performance Improvements**
  - Compression middleware for response optimization
  - MongoDB aggregation pipelines for stats calculations
  - Lean queries for read-only operations
  - Better indexing strategies

#### Changed
- 🔄 `server.js` completely refactored with new middleware stack
- 🔄 `foodLogController.js` enhanced with aggregation and weekly trends
- 🔄 Better error handling with global error middleware
- 🔄 Health check endpoint now includes timestamp
- 🔄 404 handler for undefined routes

#### Technical
- 📦 Added dependencies:
  - `helmet@^7.1.0` - Security headers
  - `express-rate-limit@^7.1.0` - Rate limiting
  - `compression@^1.7.4` - Response compression
  - `express-validator@^7.0.1` - Input validation
  - `morgan@^1.10.0` - HTTP logging

### 📚 Documentation

#### Added
- 📝 Complete README.md rewrite with:
  - Beautiful badges and visual hierarchy
  - Comprehensive feature list
  - Detailed architecture documentation
  - Security and performance sections
  - UI/UX highlights
  - Known limitations and future roadmap
- 🚀 QUICKSTART.md for 5-minute setup guide
- 📋 CHANGELOG.md (this file)

## [1.0.0] - Initial Release

### Features
- ✅ User authentication (Customer & Admin)
- ✅ Food search with MongoDB and Edamam API fallback
- ✅ Dynamic nutrition calculation (per 100g standardization)
- ✅ Food logging with date filtering
- ✅ Customer dashboard with charts (Recharts)
- ✅ Admin dashboard with CRUD operations
- ✅ RESTful API with JWT authentication
- ✅ MongoDB database with Mongoose ODM
- ✅ React 18 frontend with Vite
- ✅ Tailwind CSS for styling
- ✅ Responsive design

### Tech Stack
- Frontend: React 18, Vite, Tailwind CSS, Recharts, Axios
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
- Database: MongoDB with text indexing

---

## Version History Summary

- **v2.0.0** - 3D visualization overhaul with glassmorphism UI and backend optimizations
- **v1.0.0** - Initial MVP with core nutrition tracking features

---

## Migration Guide (v1.0 → v2.0)

### Frontend
No breaking changes. Simply:
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install --legacy-peer-deps`
3. New components are additive (AnimatedBackground, MacroSphere3D)

### Backend
1. Install new dependencies: `npm install`
2. Add to `.env`:
   ```env
   CORS_ORIGIN=http://localhost:3000,http://localhost:5173
   NODE_ENV=development
   ```
3. No database migrations needed - fully backward compatible

### Testing After Update
1. Start backend: `npm run dev`
2. Start frontend: `npm run dev`
3. Verify 3D graphics render on landing page
4. Test weekly trends endpoint: `GET /api/food-logs/trends`
5. Check that rate limiting works (try >20 login attempts)

---

## Known Issues

### v2.0.0
- Three.js may have performance issues on low-end mobile devices
- Safari has limited WebGL support (3D may not render)
- Weekly trends limited to 7 days (could be parameterized)

---

## Contributors

- Lead Developer: [Your Name]
- UI/UX Design: [Your Name]
- Backend Architect: [Your Name]

## Special Thanks

- Three.js community for excellent 3D rendering
- React Three Fiber team for React integration
- Recharts for beautiful chart components
- Tailwind CSS for utility-first styling
- MongoDB team for powerful aggregation pipelines
