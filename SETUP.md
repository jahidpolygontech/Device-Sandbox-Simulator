# Quick Setup Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Setup Database
```bash
# Create database and import schema
mysql -u root -p < database/schema.sql
```

### Step 2: Configure Backend
Edit `backend/config/database.php`:
```php
define('DB_USER', 'your_username');  // Change this
define('DB_PASS', 'your_password');  // Change this
```

Move backend to your web server:
- **XAMPP**: Copy `backend/` to `/xampp/htdocs/light-fan/backend/`
- **WAMP**: Copy `backend/` to `/wamp/www/light-fan/backend/`
- **Built-in PHP server**: Run `php -S localhost:8000` from backend directory

### Step 3: Start Frontend
```bash
cd frontend
npm install
npm start
```

## ⚙️ Configuration Checklist

- [ ] MySQL database created
- [ ] Database credentials updated in `backend/config/database.php`
- [ ] Backend accessible at `http://localhost:8000` (or your server URL)
- [ ] Frontend API URL updated in `src/context/AppContext.js` if needed
- [ ] Both frontend and backend running

## 🧪 Test Your Setup

1. **Test Backend API**:
   ```bash
   curl http://localhost:8000/api/presets
   ```
   Should return JSON with presets

2. **Test Frontend**:
   Open `http://localhost:3000` in browser
   - See sidebar with devices
   - Drag a device to canvas
   - Device should appear with controls

## 🔧 Alternative Backend Setup (PHP Built-in Server)

If you don't have XAMPP/WAMP:

```bash
cd backend
php -S localhost:8000
```

Then update `frontend/src/context/AppContext.js`:
```javascript
const API_URL = 'http://localhost:8000';
```

## 📝 Default Database Credentials

The schema file uses these defaults:
- **Host**: localhost
- **Database**: device_simulator
- **User**: root
- **Password**: (empty)

Change these in `backend/config/database.php` to match your setup.

## ❓ Need Help?

See the full README.md for:
- Detailed troubleshooting
- API documentation
- Architecture explanation
- Development guidelines
