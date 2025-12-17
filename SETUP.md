# Canvas Builder - Quick Start Guide

## Development Setup

### 1. Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

### 2. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
App runs on: http://localhost:3000

### 3. Test the Application

1. Open http://localhost:3000 in your browser
2. Initialize a canvas with desired dimensions
3. Add shapes, text, and images
4. Export as PDF

## Production Build

### Frontend Build
```bash
cd frontend
npm run build
```
This creates a `dist` folder with optimized production files.

### Backend Production
```bash
cd backend
npm start
```

## Deployment to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. From the project root:
```bash
vercel
```

3. Follow the prompts to deploy

## API Testing with cURL

**Initialize Canvas:**
```bash
curl -X POST http://localhost:5000/api/canvas/initialize \
  -H "Content-Type: application/json" \
  -d '{"width":800,"height":600}'
```

**Add Rectangle:**
```bash
curl -X POST http://localhost:5000/api/canvas/add-rectangle \
  -H "Content-Type: application/json" \
  -d '{"sessionId":"YOUR_SESSION_ID","x":50,"y":50,"width":200,"height":100,"fillColor":"#3498db"}'
```

**Export PDF:**
```bash
curl -X POST http://localhost:5000/api/canvas/export-pdf \
  -H "Content-Type: application/json" \
  -d '{"sessionId":"YOUR_SESSION_ID","optimize":true}' \
  --output canvas.pdf
```

## Troubleshooting

### Canvas library build errors (Windows)
```bash
npm install --global windows-build-tools
```

### Port conflicts
Change ports in:
- Backend: `backend/server.js` (default: 5000)
- Frontend: `frontend/vite.config.js` (default: 3000)

### Module not found errors
Delete node_modules and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
```
