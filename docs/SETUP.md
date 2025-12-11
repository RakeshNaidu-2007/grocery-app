# Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - Download from [nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js)
- **Git** - Download from [git-scm.com](https://git-scm.com)
- A code editor like VS Code

## Installation Steps

### 1. Clone or Extract the Repository

```bash
# If using git
git clone https://github.com/yourusername/grocery-app.git
cd grocery-app

# Or extract the zip file and navigate to it
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Verify installation
npm list

# Start the backend server
npm start
```

You should see:
```
🛒 Grocery App Backend running on http://localhost:5000
📚 API Documentation: http://localhost:5000/api
```

### 3. Frontend Setup (New Terminal/Command Prompt)

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Verify installation
npm list

# Start the frontend development server
npm start
```

The frontend will automatically open in your browser at `http://localhost:3000`

## Verification

### Backend
- Open browser and visit: `http://localhost:5000/api/products`
- You should see JSON data with 8 grocery items

### Frontend
- Browse to: `http://localhost:3000`
- You should see the GroceryCart homepage with product listings
- Try adding items to cart and proceeding to checkout

## File Structure Explanation

```
grocery-app/
├── backend/
│   ├── server.js          # Main Express server
│   ├── package.json       # Dependencies (express, cors, uuid, dotenv)
│   ├── .env               # Port and environment configuration
│   └── node_modules/      # Installed packages (auto-created)
│
├── frontend/
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Styling
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   ├── public/
│   │   └── index.html     # HTML template
│   ├── package.json       # Dependencies (react, react-dom, react-scripts)
│   └── node_modules/      # Installed packages (auto-created)
│
└── docs/                  # Documentation files
```

## Configuration

### Environment Variables (Backend)

Edit `backend/.env`:
```
PORT=5000                    # Server port
NODE_ENV=development         # Environment mode
```

### Proxy Configuration (Frontend)

Check `frontend/package.json`:
```json
"proxy": "http://localhost:5000"
```

This tells the frontend where to find the backend API.

## Troubleshooting

### Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution:**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### npm install Errors

**Problem:** `npm ERR! Unexpected end of JSON input`

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### CORS Errors

**Problem:** `Access to XMLHttpRequest blocked by CORS policy`

**Solution:**
- Ensure backend is running on `http://localhost:5000`
- Verify `proxy` setting in `frontend/package.json`
- Restart both frontend and backend

### Frontend Shows Blank Page

**Problem:** Nothing displays or console shows errors

**Solution:**
```bash
# Make sure backend is running
curl http://localhost:5000/api/products

# Restart frontend
npm start

# Clear browser cache (Ctrl+Shift+Delete)
```

## Development Mode

### Watch/Hot Reload

**Backend:** Uses built-in Node.js (supports editing and restart)
- Stop server: Ctrl+C
- Make changes to `server.js`
- Restart: `npm start`

**Frontend:** React automatically reloads on code changes
- Edit any file in `src/`
- Changes appear automatically in browser

### Debug Mode

**Browser DevTools:**
- Open DevTools: F12 or Ctrl+Shift+I
- Check Console tab for errors
- Use Network tab to inspect API calls

## Common Tasks

### Add a New Product

Edit `backend/server.js` - add to the `products` array:
```javascript
{ 
  id: uuidv4(), 
  name: 'New Product', 
  price: 9.99, 
  category: 'Category', 
  image: '🍎', 
  stock: 100 
}
```

### Change Server Port

Edit `backend/.env`:
```
PORT=8000
```

Also update `frontend/package.json`:
```json
"proxy": "http://localhost:8000"
```

### Modify Product Display

Edit `frontend/src/App.js` - modify the `products-grid` CSS in `App.css`

## Next Steps

1. ✅ Verify both servers are running
2. 📝 Read API documentation: `docs/API.md`
3. 🚀 Explore deployment options: `docs/DEPLOYMENT.md`
4. 🛠️ Customize products and styling
5. 📦 Prepare for production deployment

## Getting Help

If you encounter issues:
1. Check the terminal/console for error messages
2. Review the Troubleshooting section above
3. Check browser DevTools (F12)
4. Review API docs for endpoint requirements
5. Ensure both servers are running

## Tips for Success

- Always run backend BEFORE frontend
- Keep terminal windows open to see logs
- Use fresh browser tab if issues occur
- Check that ports 3000 and 5000 are not blocked
- Disable browser extensions if they cause issues
