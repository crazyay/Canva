# Canvas Builder - Complete File Structure

```
rocketium/
│
├── 📄 README.md                          # Main documentation
├── 📄 GETTING_STARTED.md                 # Quick start guide  
├── 📄 SETUP.md                           # Setup instructions
├── 📄 PROJECT_OVERVIEW.md                # Detailed overview
├── 📄 QUICK_REFERENCE.md                 # Quick reference
├── 📄 DEPLOYMENT.md                      # Deployment guide
├── 📄 .gitignore                         # Git ignore rules
├── 📄 vercel.json                        # Vercel deployment config
├── 📄 Canvas-Builder-API.postman_collection.json  # API testing
│
├── 🔧 install.bat                        # Windows install script
├── 🔧 install.sh                         # Linux/Mac install script
├── 🔧 start.bat                          # Windows start script
│
├── 📁 backend/                           # Backend Server
│   ├── 📄 server.js                     # Express server entry point
│   ├── 📄 package.json                  # Backend dependencies
│   ├── 📄 .env.example                  # Environment variables template
│   ├── 📄 .gitignore                    # Backend git ignore
│   │
│   ├── 📁 controllers/                   # Business Logic
│   │   └── 📄 canvasController.js       # Canvas operations handler
│   │
│   ├── 📁 middleware/                    # Express Middleware
│   │   └── 📄 upload.js                 # File upload configuration
│   │
│   ├── 📁 routes/                        # API Routes
│   │   └── 📄 canvas.js                 # Canvas endpoints
│   │
│   └── 📁 uploads/                       # Uploaded Images Storage
│       └── (auto-generated files)
│
└── 📁 frontend/                          # Frontend Application
    ├── 📄 index.html                    # HTML entry point
    ├── 📄 package.json                  # Frontend dependencies
    ├── 📄 vite.config.js                # Vite configuration
    ├── 📄 .env.example                  # Frontend env template
    ├── 📄 .gitignore                    # Frontend git ignore
    │
    └── 📁 src/                           # Source Files
        ├── 📄 main.jsx                  # React entry point
        ├── 📄 index.css                 # Global styles
        ├── 📄 App.jsx                   # Main React component
        └── 📄 App.css                   # Component styles
```

## 📊 File Statistics

### Backend (7 files)
- **server.js**: Express server setup, middleware, error handling
- **canvasController.js**: Canvas operations, PDF export logic
- **canvas.js**: API route definitions
- **upload.js**: Multer file upload configuration
- **package.json**: Dependencies (express, canvas, pdfkit, sharp, multer, cors)
- **.env.example**: Environment variable template
- **.gitignore**: Ignore node_modules, uploads, PDFs

### Frontend (7 files)
- **index.html**: HTML template
- **main.jsx**: React initialization
- **App.jsx**: Main component with all UI logic (~400 lines)
- **App.css**: Component styling with gradients and animations
- **index.css**: Global styles and resets
- **vite.config.js**: Vite build configuration
- **package.json**: Dependencies (react, react-dom, axios, vite)

### Documentation (6 files)
- **README.md**: Complete API documentation and features
- **GETTING_STARTED.md**: Quick start guide for beginners
- **SETUP.md**: Detailed setup instructions
- **PROJECT_OVERVIEW.md**: Architecture and implementation details
- **QUICK_REFERENCE.md**: Quick tips and common tasks
- **DEPLOYMENT.md**: Deployment checklist and guide

### Configuration (7 files)
- **vercel.json**: Vercel deployment configuration
- **install.bat**: Windows installation script
- **install.sh**: Unix installation script
- **start.bat**: Windows start script
- **.gitignore**: Root git ignore
- **.env.example** (x2): Environment templates
- **Canvas-Builder-API.postman_collection.json**: API test collection

## 🔗 Data Flow

```
User Request
    ↓
Frontend (React)
    ↓
Axios HTTP Client
    ↓
Express Server (server.js)
    ↓
Routes (canvas.js)
    ↓
Middleware (upload.js) [if file upload]
    ↓
Controller (canvasController.js)
    ↓
Canvas API / PDFKit / Sharp
    ↓
Response (Preview/PDF)
    ↓
Frontend Display
    ↓
User
```

## 🎯 Key Dependencies

### Backend
```
express@4.18.2         → Web framework
canvas@2.11.2          → Canvas manipulation
pdfkit@0.13.0          → PDF generation
sharp@0.32.6           → Image optimization
multer@1.4.5-lts.1     → File uploads
cors@2.8.5             → CORS handling
nodemon@3.0.1          → Dev auto-reload
```

### Frontend
```
react@18.2.0           → UI framework
react-dom@18.2.0       → React DOM rendering
axios@1.6.0            → HTTP client
vite@5.0.8             → Build tool & dev server
@vitejs/plugin-react   → React plugin for Vite
```

## 📡 API Endpoints Summary

```
GET  /api/health                    → Health check
POST /api/canvas/initialize         → Create canvas
POST /api/canvas/add-rectangle      → Add rectangle
POST /api/canvas/add-circle         → Add circle
POST /api/canvas/add-text           → Add text
POST /api/canvas/add-image          → Upload image
POST /api/canvas/preview            → Get preview
POST /api/canvas/export-pdf         → Export PDF
```

## 💾 Storage Locations

```
In-Memory:
  └── Canvas Sessions (canvasSessions Map)
      ├── Canvas Context
      ├── Canvas Dimensions
      └── Element History

File System:
  └── backend/uploads/
      └── Uploaded Images (auto-cleaned)

Generated:
  └── PDF Files (streamed to client)
```

## 🎨 Frontend Components Structure

```
App Component
├── Header Section
│   ├── Title
│   └── Description
│
├── Message Notification (conditional)
│
├── Container (Grid Layout)
│   ├── Controls Panel (Left)
│   │   ├── Canvas Settings Section
│   │   ├── Rectangle Section
│   │   ├── Circle Section
│   │   ├── Text Section
│   │   ├── Image Upload Section
│   │   └── Export Section
│   │
│   └── Preview Panel (Right)
│       ├── Title
│       └── Canvas Preview Image
│
└── Loading Overlay (conditional)
```

## 🔐 Security Features

```
✅ File Type Validation
✅ File Size Limits (5MB)
✅ CORS Configuration
✅ Input Validation
✅ Error Handling
✅ Path Sanitization
✅ Content-Type Validation
```

## 🚀 Performance Optimizations

```
Backend:
  ✅ PDF Compression (built-in)
  ✅ Image Optimization (Sharp)
  ✅ Streaming Responses
  ✅ Efficient Canvas Rendering

Frontend:
  ✅ Code Splitting (Vite)
  ✅ CSS Minification
  ✅ Asset Optimization
  ✅ Lazy Loading
```

## 📈 Lines of Code (Approximate)

```
Backend:
  server.js              →    50 lines
  canvasController.js    →   280 lines
  canvas.js              →    20 lines
  upload.js              →    30 lines
  Total Backend          →   380 lines

Frontend:
  App.jsx                →   400 lines
  App.css                →   250 lines
  main.jsx               →    10 lines
  index.css              →    20 lines
  Total Frontend         →   680 lines

Documentation          →  2000+ lines
Configuration          →   200 lines

Grand Total            →  3260+ lines
```

## 🎓 Technologies Used

```
Languages:
  ✅ JavaScript (ES6+)
  ✅ JSX (React)
  ✅ CSS3
  ✅ HTML5
  ✅ JSON

Frameworks & Libraries:
  ✅ Node.js
  ✅ Express.js
  ✅ React
  ✅ Vite

APIs & Tools:
  ✅ HTML5 Canvas API
  ✅ PDFKit
  ✅ Sharp
  ✅ Multer
  ✅ Axios

Development Tools:
  ✅ npm
  ✅ Git
  ✅ Postman
  ✅ VS Code (recommended)

Deployment:
  ✅ Vercel
  ✅ Git/GitHub
```
