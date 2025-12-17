# Canvas Builder - Quick Reference

## 🚀 Quick Start (Windows)

### Option 1: Automated Setup
```batch
# Run this in PowerShell or Command Prompt
install.bat
```

### Option 2: Manual Setup
```batch
# Backend
cd backend
npm install
npm run dev

# Frontend (in new terminal)
cd frontend
npm install
npm run dev
```

### Option 3: Start Both Servers
```batch
start.bat
```

## 📡 Default URLs
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- Health Check: http://localhost:5000/api/health

## 🎨 Usage Workflow

1. **Initialize** → Set dimensions, click "Initialize Canvas"
2. **Add Elements** → Use forms to add shapes, text, images
3. **Preview** → See updates in real-time
4. **Export** → Click "Export as PDF" to download

## 📝 Common Canvas Dimensions

| Name | Width | Height | Use Case |
|------|-------|--------|----------|
| HD | 1280 | 720 | Presentations |
| Full HD | 1920 | 1080 | High-res designs |
| Square | 1000 | 1000 | Social media |
| A4 | 595 | 842 | Print documents |
| Letter | 612 | 792 | US documents |
| Default | 800 | 600 | Quick designs |

## 🎨 Color Codes (Quick Copy)

### Primary Colors
- Blue: `#3498db`
- Red: `#e74c3c`
- Green: `#2ecc71`
- Yellow: `#f39c12`
- Purple: `#9b59b6`

### Neutral Colors
- Dark: `#2c3e50`
- Gray: `#95a5a6`
- Light: `#ecf0f1`
- White: `#ffffff`
- Black: `#000000`

## 📐 Element Positioning Tips

### Rectangle Example
```json
{
  "x": 50,        // Left position
  "y": 50,        // Top position
  "width": 200,   // Rectangle width
  "height": 100   // Rectangle height
}
```

### Circle Example
```json
{
  "x": 400,       // Center X
  "y": 300,       // Center Y
  "radius": 80    // Circle radius
}
```

### Text Example
```json
{
  "text": "Hello!",
  "x": 300,       // Text X position
  "y": 500,       // Text Y position (baseline)
  "fontSize": 32,
  "fontFamily": "Arial"
}
```

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5000 in use | Change PORT in backend/server.js |
| Port 3000 in use | Change port in frontend/vite.config.js |
| Canvas build error | Run `npm install --global windows-build-tools` |
| Upload not working | Check uploads/ folder exists in backend |
| Preview not showing | Check console for API errors |
| PDF not downloading | Check browser download settings |

## 📦 Dependencies Overview

### Backend
```json
{
  "express": "Web framework",
  "canvas": "Canvas manipulation",
  "pdfkit": "PDF generation",
  "sharp": "Image optimization",
  "multer": "File uploads",
  "cors": "CORS handling"
}
```

### Frontend
```json
{
  "react": "UI framework",
  "vite": "Build tool",
  "axios": "HTTP client"
}
```

## 🌐 API Quick Test

### Using cURL
```bash
# Health check
curl http://localhost:5000/api/health

# Initialize canvas
curl -X POST http://localhost:5000/api/canvas/initialize \
  -H "Content-Type: application/json" \
  -d "{\"width\":800,\"height\":600}"
```

### Using PowerShell
```powershell
# Health check
Invoke-RestMethod -Uri "http://localhost:5000/api/health"

# Initialize canvas
$body = @{
    width = 800
    height = 600
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/canvas/initialize" `
  -Method Post `
  -ContentType "application/json" `
  -Body $body
```

## 📁 File Structure Reference

```
rocketium/
├── backend/                    # Backend server
│   ├── controllers/           # Business logic
│   ├── middleware/            # Express middleware
│   ├── routes/                # API routes
│   ├── uploads/               # Uploaded files
│   ├── server.js             # Entry point
│   └── package.json          # Dependencies
├── frontend/                  # React frontend
│   ├── src/                  # Source files
│   │   ├── App.jsx          # Main component
│   │   └── App.css          # Styles
│   ├── index.html           # HTML template
│   └── package.json         # Dependencies
├── README.md                 # Main documentation
├── SETUP.md                  # Setup guide
├── PROJECT_OVERVIEW.md       # Detailed overview
├── QUICK_REFERENCE.md        # This file
├── install.bat               # Installation script
├── start.bat                 # Start script
└── vercel.json              # Deployment config
```

## 🎯 Pro Tips

1. **Canvas Size**: Start with 800x600 for testing, scale up for production
2. **Colors**: Use color picker for consistency
3. **Text Position**: Y coordinate is the baseline, add font size for visible placement
4. **Images**: Keep under 5MB, use common formats (PNG, JPEG)
5. **Preview**: Click "Add" buttons to see updates in real-time
6. **Export**: Always export with optimization enabled for smaller files
7. **Session**: Initialize once, add multiple elements before exporting
8. **Testing**: Use Postman collection for API testing

## 🔗 Useful Links

- Node.js Download: https://nodejs.org/
- VS Code: https://code.visualstudio.com/
- Postman: https://www.postman.com/
- Vercel: https://vercel.com/

## 💡 Sample Workflow

1. Initialize 1920x1080 canvas
2. Add blue rectangle at (100, 100) sized 400x200
3. Add red circle at (960, 540) with radius 150
4. Add text "My Design" at (860, 100) size 48
5. Upload logo image at (1600, 900) sized 250x100
6. Preview and adjust positions
7. Export as optimized PDF

## 📞 Getting Help

1. Check console logs (F12 in browser)
2. Check terminal output for backend errors
3. Review README.md for detailed docs
4. Test API with Postman collection
5. Verify file permissions for uploads folder
