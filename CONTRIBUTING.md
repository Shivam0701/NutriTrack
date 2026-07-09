# Contributing to NutriTrack

First off, thank you for considering contributing to NutriTrack! 🎉

## Code of Conduct

This project adheres to a simple code of conduct:
- Be respectful and constructive
- Welcome newcomers and help them learn
- Focus on what is best for the community
- Show empathy towards other community members

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues. When you create a bug report, include as many details as possible:

**Bug Report Template:**
```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
 - OS: [e.g. macOS, Windows, Linux]
 - Browser: [e.g. Chrome 120, Firefox 121]
 - Node version: [e.g. 18.17.0]
 - MongoDB version: [e.g. 6.0.0]

**Additional context**
Any other context about the problem.
```

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. Create an issue and provide:

- **Clear title** - Use a descriptive title
- **Detailed description** - Explain the enhancement
- **Use cases** - Why would this be useful?
- **Mockups** - Visual examples if applicable

### Pull Requests

1. **Fork the repo** and create your branch from `main`
2. **Make your changes** following our coding standards
3. **Test your changes** thoroughly
4. **Update documentation** if needed
5. **Write clear commit messages**
6. **Submit a pull request**

## Development Setup

See [QUICKSTART.md](QUICKSTART.md) for detailed setup instructions.

Quick version:
```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/nutritrack.git
cd nutritrack

# Install dependencies
cd backend && npm install && cd ..
cd frontend && npm install --legacy-peer-deps && cd ..

# Set up environment variables
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env

# Start development
./start.sh  # Linux/macOS
# or
./start.ps1  # Windows
```

## Coding Standards

### JavaScript/React

- Use **ES6+ features** (const/let, arrow functions, destructuring)
- **Functional components** with hooks (no class components)
- Use **async/await** instead of promises chains
- Keep components **small and focused** (single responsibility)
- Use **meaningful variable names** (no single letters except for loops)

### File Organization

```
src/
├── components/     # Reusable UI components
├── pages/          # Route-level page components
├── context/        # React Context providers
├── services/       # API calls and external services
└── utils/          # Helper functions
```

### Naming Conventions

- **Components**: PascalCase (e.g., `CustomerDashboard.jsx`)
- **Functions**: camelCase (e.g., `calculateNutrition`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_LOGIN_ATTEMPTS`)
- **Files**: Match component name (e.g., `CustomerDashboard.jsx`)

### Code Style

- **Indentation**: 2 spaces (no tabs)
- **Line length**: Max 100 characters
- **Quotes**: Single quotes for JS, double for JSX attributes
- **Semicolons**: Required
- **Trailing commas**: Required for multi-line

### Git Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(dashboard): add weekly nutrition trends chart

Added a new line chart to display 7-day nutrition trends.
Uses Recharts LineChart component with daily aggregated data.

Closes #123
```

```
fix(auth): resolve JWT token expiration issue

Token was not being refreshed properly, causing premature logouts.
Now correctly checks token expiry and refreshes when needed.
```

## Testing

While we don't have automated tests yet (contributions welcome!), please manually test:

### Frontend Testing Checklist
- [ ] All pages load without errors
- [ ] Forms validate correctly
- [ ] Navigation works (all routes)
- [ ] 3D graphics render properly
- [ ] Responsive on mobile, tablet, desktop
- [ ] No console errors

### Backend Testing Checklist
- [ ] All API endpoints respond correctly
- [ ] Authentication works (login/register/logout)
- [ ] Authorization checks work (customer vs admin)
- [ ] Database operations succeed
- [ ] Error handling returns appropriate messages
- [ ] Rate limiting works

### API Testing with curl
```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Test registration
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@test.com","password":"test123"}'

# Test protected endpoint (use token from registration)
curl http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Documentation

- Update README.md for major features
- Add JSDoc comments for complex functions
- Update CHANGELOG.md for all changes
- Keep QUICKSTART.md accurate

## Project Structure

### Backend (`/backend`)
```
backend/
├── controllers/     # Request handlers (business logic)
├── models/          # MongoDB schemas (Mongoose models)
├── routes/          # Express route definitions
├── middleware/      # Custom middleware (auth, validation)
├── services/        # External API integrations
├── utils/           # Helper functions and utilities
└── server.js        # Entry point with Express setup
```

### Frontend (`/frontend`)
```
frontend/
├── src/
│   ├── components/  # Reusable React components
│   ├── pages/       # Route pages (one per route)
│   ├── context/     # React Context for global state
│   ├── services/    # Axios API client
│   ├── App.jsx      # Main app with routes
│   └── main.jsx     # React DOM render entry
├── public/          # Static assets
└── index.html       # HTML template
```

## Adding New Features

### Backend API Endpoint

1. Create controller function in `controllers/`
2. Add route in `routes/`
3. Add middleware if needed (auth, validation)
4. Test with curl or Postman
5. Update API docs in README

Example:
```javascript
// controllers/exampleController.js
export const getExample = async (req, res) => {
  try {
    const data = await Model.find({});
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// routes/exampleRoutes.js
import express from 'express';
import { getExample } from '../controllers/exampleController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.get('/', protect, getExample);

export default router;

// server.js
import exampleRoutes from './routes/exampleRoutes.js';
app.use('/api/examples', exampleRoutes);
```

### Frontend Page

1. Create page component in `pages/`
2. Add route in `App.jsx`
3. Use `useAuth()` for protected pages
4. Follow glassmorphism design pattern
5. Add to navigation if needed

Example:
```jsx
// pages/ExamplePage.jsx
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const ExamplePage = () => {
  const { user } = useAuth();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-700">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="backdrop-blur-lg bg-white/5 rounded-xl border border-white/10 p-6"
      >
        <h1 className="text-2xl font-bold text-white">Example Page</h1>
      </motion.div>
    </div>
  );
};

export default ExamplePage;

// App.jsx
<Route path="/example" element={<PrivateRoute><ExamplePage /></PrivateRoute>} />
```

## Questions?

Feel free to:
- Open an issue for questions
- Join discussions
- Reach out to maintainers

## Recognition

Contributors will be recognized in:
- README.md Contributors section
- CHANGELOG.md for significant contributions
- GitHub Contributors page

Thank you for contributing! 🚀
