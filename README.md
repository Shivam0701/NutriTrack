# NutriTrack - Nutrition Tracking Application

A full-stack MERN application for tracking nutrition where users can search food items, enter quantities, and get dynamically calculated nutrition values.

## Features

### Customer Features
- User registration and login
- Food search (MongoDB + External API fallback)
- Quantity input (grams or pieces)
- Dynamic nutrition calculation (per 100g values in DB)
- Save daily food intake
- Dashboard with daily calories and macro charts (Recharts)
- View and delete food logs

### Admin Features
- Admin login (separate from customer login)
- Admin dashboard with statistics
- Add, Edit, Delete food items (per 100g values)
- View user food logs (read-only)
- Manage food database

## Tech Stack

### Frontend
- React 18 (Vite)
- Tailwind CSS
- React Router
- Axios
- Recharts

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcryptjs
- MongoDB (Mongoose)

## Core Logic

- All nutrition values are standardized **per 100 grams** in the database
- User enters quantity (grams or pieces)
- Backend calculates nutrition using: `(per100gValue × userQuantity) / 100`
- Calculation handled on backend via utility function

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- (Optional) Edamam Nutrition API credentials for external food search

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/nutritrack
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
NUTRITION_API_ID=your_edamam_app_id
NUTRITION_API_KEY=your_edamam_api_key
```

**Note**: If you don't have Edamam API credentials, the app will still work but external food search won't function. You can add foods manually via admin panel.

5. Start MongoDB (if running locally):
```bash
# On macOS with Homebrew
brew services start mongodb-community

# On Linux
sudo systemctl start mongod

# On Windows (via MongoDB installer)
# MongoDB should start automatically as a service
```

6. Start the backend server:
```bash
npm run dev
# or
npm start
```

The backend will run on `http://localhost:5000`

**Admin credentials** (auto-seeded on first run):
- Email: `admin@nutritrack.com`
- Password: `admin123`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update `.env` if needed:
```env
VITE_API_URL=http://localhost:5000/api
```

5. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
NutriTrack/
├── backend/
│   ├── controllers/       # Route handlers
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── foodController.js
│   │   └── foodLogController.js
│   ├── middleware/        # Auth middleware
│   │   └── auth.js
│   ├── models/           # MongoDB models
│   │   ├── Food.js
│   │   ├── FoodLog.js
│   │   └── User.js
│   ├── routes/           # API routes
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── foodLogRoutes.js
│   │   └── foodRoutes.js
│   ├── services/         # External API services
│   │   └── nutritionApi.js
│   ├── utils/            # Utility functions
│   │   ├── calculateNutrition.js
│   │   ├── generateToken.js
│   │   └── seedAdmin.js
│   ├── server.js         # Entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/   # Reusable components
    │   │   ├── AdminRoute.jsx
    │   │   └── PrivateRoute.jsx
    │   ├── context/      # React Context
    │   │   └── AuthContext.jsx
    │   ├── pages/        # Page components
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AdminLogin.jsx
    │   │   ├── CustomerDashboard.jsx
    │   │   ├── CustomerLogin.jsx
    │   │   ├── CustomerRegister.jsx
    │   │   ├── FoodSearch.jsx
    │   │   └── LandingPage.jsx
    │   ├── services/     # API services
    │   │   └── api.js
    │   ├── App.jsx       # Main app component
    │   ├── main.jsx      # Entry point
    │   └── index.css     # Global styles
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register customer
- `POST /api/auth/login` - Login (customer or admin)
- `GET /api/auth/me` - Get current user (protected)

### Food
- `GET /api/foods/search?query=<term>` - Search foods
- `GET /api/foods/:id` - Get food by ID
- `POST /api/foods/calculate` - Calculate nutrition (protected)

### Food Logs
- `POST /api/food-logs` - Create food log (protected)
- `GET /api/food-logs` - Get user food logs (protected)
- `GET /api/food-logs/stats` - Get daily stats (protected)
- `DELETE /api/food-logs/:id` - Delete food log (protected)

### Admin
- `GET /api/admin/stats` - Get admin statistics (admin only)
- `GET /api/admin/foods` - Get all foods (admin only)
- `POST /api/admin/foods` - Create food (admin only)
- `PUT /api/admin/foods/:id` - Update food (admin only)
- `DELETE /api/admin/foods/:id` - Delete food (admin only)
- `GET /api/admin/food-logs` - Get all food logs (admin only)
- `GET /api/admin/users` - Get all users (admin only)

## Data Strategy

1. Search food in MongoDB first
2. If not found, fetch from external nutrition API (Edamam)
3. Normalize and store per-100g values in MongoDB
4. Use cached data for future searches

## UI Design

- Clean, modern health-tech UI
- White + soft green color palette (#22c55e primary)
- Rounded cards, buttons, inputs
- Smooth hover and transition effects
- Mobile-first responsive layout
- Professional dashboards with charts

## Sample API Response

### Calculate Nutrition
```json
{
  "food": {
    "_id": "64abc123...",
    "name": "Apple"
  },
  "quantity": 150,
  "nutrition": {
    "calories": 78,
    "protein": 0.45,
    "carbs": 20.55,
    "fat": 0.24,
    "fiber": 3.45,
    "sugar": 15.3,
    "sodium": 1.5
  }
}
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key (change in production!)
- `JWT_EXPIRE` - JWT expiration (default: 7d)
- `NUTRITION_API_ID` - Edamam API App ID (optional)
- `NUTRITION_API_KEY` - Edamam API Key (optional)

### Frontend (.env)
- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)

## Development

- Backend runs on port 5000
- Frontend runs on port 3000
- Frontend proxies `/api` requests to backend (configured in vite.config.js)

## Production Notes

- Change JWT_SECRET in production
- Use MongoDB Atlas or secure MongoDB instance
- Set up proper CORS configuration
- Use environment variables for all secrets
- Build frontend: `npm run build` (output in `dist/`)

## License

ISC

