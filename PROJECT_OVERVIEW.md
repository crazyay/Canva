# Canvas Builder - Project Overview

## 📋 Assignment Requirements Checklist

### ✅ Technology Stack
- [x] **Backend**: Node.js with Express
- [x] **Frontend**: React with Vite (HTML, CSS, JavaScript)
- [x] **Canvas Manipulation**: node-canvas library (HTML5 Canvas API)
- [x] **PDF Export**: PDFKit library
- [x] **Size Optimization**: Sharp library for image compression

### ✅ Key Features Implemented

#### 1. Initialize Canvas
- [x] Customizable width and height
- [x] Session-based canvas management
- [x] White background initialization

#### 2. Add Elements
- [x] **Rectangles**: Position, size, fill color, stroke color, stroke width
- [x] **Circles**: Center position, radius, fill color, stroke color, stroke width
- [x] **Text**: Content, position, font size, font family, color, alignment
- [x] **Images**: Upload support, URL support, position, custom dimensions

#### 3. Export as PDF
- [x] High-quality PDF export
- [x] Downloadable file generation
- [x] Proper file naming with session ID

#### 4. PDF Optimization
- [x] Image compression using Sharp (80% quality)
- [x] PDF compression enabled (PDFKit)
- [x] Progressive PNG rendering
- [x] Compression level 9 for maximum reduction

### ✅ Deliverables
- [x] Complete GitHub-ready codebase
- [x] Organized file structure
- [x] Comprehensive README.md
- [x] Setup documentation (SETUP.md)
- [x] API documentation
- [x] Postman collection for testing
- [x] Vercel deployment configuration
- [x] Installation scripts (.bat for Windows)

## 🏗️ Architecture

### Backend Architecture
```
backend/
├── server.js              # Express server setup, middleware, error handling
├── routes/
│   └── canvas.js         # API route definitions
├── controllers/
│   └── canvasController.js # Business logic for canvas operations
├── middleware/
│   └── upload.js         # Multer configuration for file uploads
└── uploads/              # Storage for uploaded images
```

### Frontend Architecture
```
frontend/
├── src/
│   ├── App.jsx          # Main component with all UI logic
│   ├── App.css          # Component styling
│   ├── main.jsx         # React entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
└── vite.config.js       # Vite configuration
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/canvas/initialize` | Create new canvas |
| POST | `/api/canvas/add-rectangle` | Add rectangle to canvas |
| POST | `/api/canvas/add-circle` | Add circle to canvas |
| POST | `/api/canvas/add-text` | Add text to canvas |
| POST | `/api/canvas/add-image` | Upload and add image |
| POST | `/api/canvas/preview` | Get canvas preview as base64 |
| POST | `/api/canvas/export-pdf` | Export canvas as PDF |

## 🎨 Frontend Features

### User Interface Components
1. **Canvas Settings Panel**
   - Width and height input
   - Initialize button
   - Disable after initialization

2. **Rectangle Form**
   - Position (X, Y)
   - Dimensions (Width, Height)
   - Colors (Fill, Stroke)
   - Stroke width

3. **Circle Form**
   - Center position (X, Y)
   - Radius
   - Colors (Fill, Stroke)
   - Stroke width

4. **Text Form**
   - Text content
   - Position (X, Y)
   - Font size and family
   - Color picker

5. **Image Upload Form**
   - File picker
   - Position (X, Y)
   - Custom dimensions
   - Preview support

6. **Canvas Preview**
   - Real-time canvas visualization
   - Base64 image display
   - Responsive container

7. **Export Button**
   - Prominent placement
   - Download functionality
   - Optimization toggle

### UI/UX Features
- Gradient background design
- Smooth animations
- Hover effects on buttons
- Loading overlay for async operations
- Success/error message notifications
- Responsive grid layout
- Custom scrollbar styling
- Color picker inputs
- Disabled states for form validation

## 🔧 Technical Implementation

### Session Management
- In-memory Map storage (can be upgraded to Redis)
- Unique session IDs (timestamp-based)
- Canvas context preservation
- Element history tracking

### Image Handling
- Multer for multipart/form-data
- 5MB file size limit
- Image type validation
- Sharp for optimization

### PDF Generation
- PDFKit document creation
- Custom page dimensions (matches canvas)
- Metadata inclusion
- Streaming response
- Compression enabled

### Optimization Techniques
1. **Image Compression**
   - Quality: 80%
   - Compression level: 9
   - Progressive rendering
   - Format: PNG

2. **PDF Compression**
   - Built-in PDFKit compression
   - Optimized image embedding
   - Efficient document structure

## 🚀 Deployment

### Vercel Configuration
- Monorepo structure
- Backend as serverless function
- Frontend static build
- Route configuration for API proxy

### Environment Variables
**Backend:**
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment mode

**Frontend:**
- `VITE_API_URL`: Backend API URL

## 📊 Performance Considerations

### Backend
- Session cleanup (can be implemented with TTL)
- File upload limits (5MB)
- Memory management for canvas instances
- Compression for smaller PDFs

### Frontend
- Code splitting with Vite
- Optimized React rendering
- CSS minification in production
- Asset optimization

## 🧪 Testing the Application

### Manual Testing Steps
1. Initialize canvas with custom dimensions
2. Add multiple rectangles with different colors
3. Add circles at various positions
4. Add text with different fonts
5. Upload and position images
6. Verify real-time preview updates
7. Export PDF and verify file size
8. Test with different canvas sizes

### API Testing
- Use provided Postman collection
- Test each endpoint individually
- Verify session management
- Check error handling

## 🔐 Security Features
- File type validation for uploads
- File size limits
- CORS configuration
- Input validation
- Error handling middleware

## 📈 Future Enhancements
- Persistent storage (Database/Redis)
- User authentication
- Canvas templates
- Undo/redo functionality
- Layer management
- More shape types (polygons, lines, etc.)
- Gradient support
- Export to multiple formats (PNG, JPEG)
- Collaborative editing
- Cloud storage integration

## 🎓 Learning Outcomes
This project demonstrates:
- Full-stack development skills
- RESTful API design
- Canvas manipulation
- File upload handling
- PDF generation
- React state management
- Responsive UI design
- Deployment configuration
- Documentation best practices

## 📞 Support
For issues or questions:
1. Check the README.md
2. Review SETUP.md for installation help
3. Test API endpoints with Postman collection
4. Check browser console for frontend errors
5. Check terminal logs for backend errors
