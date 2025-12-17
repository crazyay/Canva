# 🎉 Canvas Builder - Getting Started

## Welcome!

You now have a complete Canvas Builder application with PDF export functionality. This guide will help you get started quickly.

## 📁 What You Have

Your project includes:
- ✅ **Backend API** (Node.js + Express)
- ✅ **Frontend UI** (React + Vite)
- ✅ **Canvas Manipulation** (node-canvas)
- ✅ **PDF Export** (PDFKit with optimization)
- ✅ **Complete Documentation**
- ✅ **Deployment Configuration**
- ✅ **API Testing Collection**

## 🚀 Quick Start (3 Steps)

### Step 1: Install Dependencies (Windows)
Double-click `install.bat` or run in PowerShell:
```powershell
.\install.bat
```

### Step 2: Start the Application
Double-click `start.bat` or run in PowerShell:
```powershell
.\start.bat
```

### Step 3: Open Your Browser
Navigate to: http://localhost:3000

**That's it! You're ready to create designs!**

## 🎨 Try Your First Design

1. **Initialize Canvas**
   - Keep default size (800x600) or customize
   - Click "Initialize Canvas"

2. **Add a Rectangle**
   - Position: X=50, Y=50
   - Size: 200x100
   - Pick a fill color (try blue)
   - Click "Add Rectangle"

3. **Add a Circle**
   - Center: X=400, Y=300
   - Radius: 80
   - Pick a fill color (try red)
   - Click "Add Circle"

4. **Add Text**
   - Type: "My First Canvas!"
   - Position: X=300, Y=500
   - Size: 32
   - Click "Add Text"

5. **Export PDF**
   - Click "Export as PDF"
   - Check your downloads folder!

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| [README.md](README.md) | Main documentation & API reference |
| [SETUP.md](SETUP.md) | Detailed setup instructions |
| [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) | Complete project details |
| [QUICK_REFERENCE.md](QUICK_REFERENCE.md) | Quick tips & commands |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Deployment guide for Vercel |

## 🔧 Manual Setup (Alternative)

If you prefer manual setup:

### Backend
```powershell
cd backend
npm install
npm run dev
```
Server runs on http://localhost:5000

### Frontend
```powershell
cd frontend
npm install
npm run dev
```
App runs on http://localhost:3000

## 📡 Test the API

### Option 1: Use the Frontend
The easiest way - just use the web interface!

### Option 2: Postman
1. Import `Canvas-Builder-API.postman_collection.json`
2. Test each endpoint
3. Replace `YOUR_SESSION_ID` with actual session ID

### Option 3: PowerShell
```powershell
# Health check
Invoke-RestMethod http://localhost:5000/api/health

# Initialize canvas
$body = @{ width = 800; height = 600 } | ConvertTo-Json
Invoke-RestMethod http://localhost:5000/api/canvas/initialize -Method Post -ContentType "application/json" -Body $body
```

## 🌐 Deploy to Vercel

### Prerequisites
- GitHub account
- Vercel account (free)

### Steps
1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to vercel.com
   - Import your GitHub repository
   - Vercel will auto-detect the configuration
   - Click "Deploy"

3. **Done!** Your app is live 🎉

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed instructions.

## 🎯 Key Features

### ✅ What Works
- Canvas with custom dimensions
- Add rectangles with colors and strokes
- Add circles with colors and strokes
- Add text with multiple fonts
- Upload and position images
- Real-time preview
- Export to optimized PDF
- Responsive design
- Error handling

### 🚀 Future Enhancements (You Can Add)
- Undo/redo functionality
- Layer management
- More shapes (polygons, lines, arrows)
- Gradient fills
- Shadow effects
- Canvas templates
- Save/load projects
- User accounts
- Collaborative editing

## 📊 Project Stats

- **Total Files:** 27
- **Backend Files:** 7
- **Frontend Files:** 7
- **Documentation:** 6 files
- **Configuration:** 7 files
- **Lines of Code:** ~1,500+

## 🎓 What You'll Learn

This project demonstrates:
- ✅ RESTful API design
- ✅ File upload handling
- ✅ Canvas manipulation
- ✅ PDF generation
- ✅ Image optimization
- ✅ React state management
- ✅ Responsive UI design
- ✅ Full-stack architecture
- ✅ Deployment practices

## 🆘 Troubleshooting

### Issue: Canvas library won't install
**Solution:** Install Windows build tools
```powershell
npm install --global windows-build-tools
```

### Issue: Port already in use
**Solution:** Change port in:
- Backend: `backend/server.js` (line with PORT)
- Frontend: `frontend/vite.config.js` (server.port)

### Issue: Upload not working
**Solution:** Check that `backend/uploads/` folder exists

### Issue: Preview not showing
**Solution:** Open browser console (F12) and check for errors

## 💡 Pro Tips

1. **Development:** Use `npm run dev` for auto-reload
2. **Testing:** Test API endpoints individually first
3. **Debugging:** Check browser console and terminal logs
4. **Colors:** Use the color picker for consistency
5. **Images:** Keep images under 5MB
6. **Export:** Always enable optimization for smaller PDFs
7. **Documentation:** Keep README updated with changes

## 📞 Next Steps

1. ✅ Run the application locally
2. ✅ Create your first design
3. ✅ Export a PDF
4. ✅ Test all features
5. ✅ Read the documentation
6. ✅ Deploy to Vercel
7. ✅ Share with others!

## 🎊 Success!

You're all set! You have a fully functional Canvas Builder application ready for:
- Local development
- Testing
- Deployment
- Presentation
- Portfolio inclusion

**Happy coding! 🚀**

---

## 📝 Quick Commands Reference

| Action | Command |
|--------|---------|
| Install | `install.bat` |
| Start Both | `start.bat` |
| Backend Dev | `cd backend && npm run dev` |
| Frontend Dev | `cd frontend && npm run dev` |
| Frontend Build | `cd frontend && npm run build` |
| Deploy | `vercel --prod` |

---

**Need help?** Check the documentation files or review the comments in the code!
