# Device Sandbox Simulator

A full-stack web application that allows users to interact with and control virtual devices (Light and Fan) inside a drag-and-drop sandbox environment.

## 🎯 Features

- **Drag-and-Drop Interface**: Intuitive drag-and-drop functionality to add devices to the canvas
- **Real-time Device Controls**:
  - **Light Device**: Power toggle, color temperature selection, brightness control with visual feedback
  - **Fan Device**: Power toggle, speed control with animated spinning blades
- **Preset Management**: Save and load device configurations
- **Persistent Storage**: All presets saved to MySQL database
- **Responsive Design**: Modern, clean UI with smooth animations

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **@dnd-kit** - Modern drag-and-drop library
- **Axios** - HTTP client for API calls
- **CSS3** - Styling with animations and gradients

### Backend
- **PHP** - Server-side logic
- **MySQL** - Database for storing presets and devices
- **REST API** - JSON-based API endpoints

## 📁 Project Structure

```
light-fan/
├── frontend/                  # React application
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Canvas.js      # Main canvas with dropzone
│   │   │   ├── Sidebar.js     # Devices and presets sidebar
│   │   │   ├── Light.js       # Light device component
│   │   │   └── Fan.js         # Fan device component
│   │   ├── context/
│   │   │   └── AppContext.js  # Global state management
│   │   ├── styles/            # CSS files
│   │   │   ├── Canvas.css
│   │   │   ├── Sidebar.css
│   │   │   ├── Light.css
│   │   │   └── Fan.css
│   │   ├── App.js             # Main app component with DnD
│   │   └── App.css            # Global styles
│   └── package.json
├── backend/                   # PHP backend
│   ├── api/
│   │   ├── presets.php        # Presets CRUD endpoints
│   │   └── devices.php        # Devices CRUD endpoints
│   ├── config/
│   │   └── database.php       # Database configuration
│   └── index.php              # Main router with CORS
└── database/
    └── schema.sql             # Database schema and sample data
```

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- PHP (v7.4 or higher)
- MySQL (v5.7 or higher)
- A local server environment (XAMPP, WAMP, or similar)

### 1. Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Run the schema file
source /path/to/light-fan/database/schema.sql
```

Or import via phpMyAdmin:
1. Open phpMyAdmin
2. Create a new database named `device_simulator`
3. Import `database/schema.sql`

### 2. Backend Setup

1. **Configure Database Connection**:
   Edit `backend/config/database.php` with your MySQL credentials:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'device_simulator');
   define('DB_USER', 'your_username');
   define('DB_PASS', 'your_password');
   ```

2. **Place Backend Files**:
   - Copy the `backend` folder to your web server's document root
   - For XAMPP: `/xampp/htdocs/light-fan/backend/`
   - For WAMP: `/wamp/www/light-fan/backend/`

3. **Test Backend**:
   Navigate to `http://localhost/light-fan/backend/api/presets` to verify it's working

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Update API URL in src/context/AppContext.js (line 7)
# Change this to match your backend URL:
const API_URL = 'http://localhost/light-fan/backend';

# Start development server
npm start
```

The application will open at `http://localhost:3000`

## 🚀 Usage

### Adding Devices
1. Drag a **Light Bulb** or **Ceiling Fan** from the left sidebar
2. Drop it onto the **Testing Canvas**
3. The device will appear with its control panel

### Controlling Devices

**Light Controls:**
- **Power Button**: Toggle light on/off
- **Color Temperature**: Click color circles to change light color (warm, neutral, cool, pink, blue)
- **Brightness Slider**: Adjust brightness from 0-100%

**Fan Controls:**
- **Power Button**: Toggle fan on/off
- **Speed Slider**: Adjust speed from 0-100%
- Visual feedback shows blade rotation speed

### Managing Presets
1. **Save Preset**: 
   - Add devices to canvas and configure them
   - Click "💾 Save Preset"
   - Enter a unique name
   - Click "Save"

2. **Load Preset**:
   - Drag a saved preset from the sidebar
   - Drop onto the canvas
   - All devices from preset will appear

3. **Delete Preset**:
   - Click the 🗑️ icon on any preset
   - Confirm deletion

## 🏗️ Architecture

### Frontend Architecture

**State Management**: React Context API (`AppContext`)
- Global state for devices and presets
- API integration functions
- Device CRUD operations

**Component Hierarchy**:
```
App (DndContext Provider)
└── AppLayout
    ├── Sidebar
    │   ├── DraggableDevice (Light, Fan)
    │   └── DraggablePreset
    └── Canvas (Droppable)
        ├── Light Component
        └── Fan Component
```

**Drag & Drop Flow**:
1. User drags device/preset from sidebar
2. DndContext tracks drag state
3. On drop over canvas, `handleDragEnd` fires
4. New device created or preset loaded
5. State updated, UI re-renders

### Backend Architecture

**REST API Endpoints**:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/presets` | Get all presets |
| GET | `/api/presets?id=1` | Get specific preset |
| POST | `/api/presets` | Create new preset |
| PUT | `/api/presets` | Update preset |
| DELETE | `/api/presets` | Delete preset |
| GET | `/api/devices` | Get all devices |
| POST | `/api/devices` | Create device |
| PUT | `/api/devices` | Update device |
| DELETE | `/api/devices` | Delete device |

**Database Schema**:

```sql
devices (
    id INT PRIMARY KEY AUTO_INCREMENT,
    type VARCHAR(50),
    name VARCHAR(100),
    settings JSON,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
)

presets (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) UNIQUE,
    description TEXT,
    devices JSON,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
)
```

## 🎨 Design Features

- **Gradient Backgrounds**: Modern purple gradient theme
- **Smooth Animations**: CSS transitions and keyframe animations
- **Visual Feedback**: Real-time light glow and fan rotation
- **Responsive Layout**: Flexbox and Grid-based layouts
- **Hover Effects**: Interactive button and card hover states

## 🔧 Development

### Frontend Development

```bash
cd frontend
npm start          # Start dev server
npm run build      # Build for production
npm test           # Run tests
```

### Backend Development

- Enable error reporting in PHP for debugging
- Check PHP error logs for backend issues
- Use browser DevTools Network tab to debug API calls

## 🐛 Troubleshooting

### CORS Errors
- Ensure backend `index.php` has proper CORS headers
- Check browser console for specific CORS messages

### Database Connection Failed
- Verify MySQL service is running
- Check credentials in `backend/config/database.php`
- Test connection: `mysql -u username -p database_name`

### API 404 Errors
- Ensure backend is in correct web server directory
- Check `.htaccess` if using Apache (may need URL rewriting)
- Verify API_URL in `AppContext.js` matches backend location

### Devices Not Appearing
- Check browser console for JavaScript errors
- Verify API calls are successful in Network tab
- Check React DevTools for state updates

## 📝 Sample API Requests

### Save a Preset
```bash
curl -X POST http://localhost/light-fan/backend/api/presets \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Evening Setup",
    "devices": [
      {
        "id": "light-1",
        "type": "light",
        "name": "Main Light",
        "settings": {"power": true, "colorTemp": "warm", "brightness": 60}
      }
    ]
  }'
```

### Get All Presets
```bash
curl http://localhost/light-fan/backend/api/presets
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available for educational purposes.

## 👥 Author

Full Stack Developer Task Implementation

---

**Note**: This is a demonstration project for a full-stack developer assessment. The application showcases modern web development practices including React hooks, Context API, drag-and-drop interfaces, REST APIs, and database integration.
