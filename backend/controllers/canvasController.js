const { createCanvas, loadImage } = require('@napi-rs/canvas');
const PDFDocument = require('pdfkit');
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

// Store canvas sessions (in production, use Redis or database)
const canvasSessions = new Map();

class CanvasController {
  // Initialize a new canvas
  initializeCanvas(req, res) {
    try {
      const { width = 800, height = 600, sessionId } = req.body;

      if (!width || !height) {
        return res.status(400).json({ error: 'Width and height are required' });
      }

      const id = sessionId || Date.now().toString();
      const canvas = createCanvas(width, height);
      const ctx = canvas.getContext('2d');

      // Set white background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Store canvas data
      canvasSessions.set(id, {
        canvas,
        ctx,
        width,
        height,
        elements: []
      });

      res.json({ 
        success: true, 
        sessionId: id, 
        width, 
        height,
        message: 'Canvas initialized successfully'
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Add rectangle
  addRectangle(req, res) {
    try {
      const { sessionId, x, y, width, height, fillColor, strokeColor, strokeWidth } = req.body;

      if (!sessionId || !canvasSessions.has(sessionId)) {
        return res.status(400).json({ error: 'Invalid session ID' });
      }

      const session = canvasSessions.get(sessionId);
      const { ctx } = session;

      // Draw rectangle
      if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fillRect(x, y, width, height);
      }

      if (strokeColor) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeWidth || 1;
        ctx.strokeRect(x, y, width, height);
      }

      // Store element data
      session.elements.push({
        type: 'rectangle',
        x, y, width, height, fillColor, strokeColor, strokeWidth
      });

      res.json({ 
        success: true, 
        message: 'Rectangle added successfully' 
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Add circle
  addCircle(req, res) {
    try {
      const { sessionId, x, y, radius, fillColor, strokeColor, strokeWidth } = req.body;

      if (!sessionId || !canvasSessions.has(sessionId)) {
        return res.status(400).json({ error: 'Invalid session ID' });
      }

      const session = canvasSessions.get(sessionId);
      const { ctx } = session;

      // Draw circle
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);

      if (fillColor) {
        ctx.fillStyle = fillColor;
        ctx.fill();
      }

      if (strokeColor) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeWidth || 1;
        ctx.stroke();
      }

      // Store element data
      session.elements.push({
        type: 'circle',
        x, y, radius, fillColor, strokeColor, strokeWidth
      });

      res.json({ 
        success: true, 
        message: 'Circle added successfully' 
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Add text
  addText(req, res) {
    try {
      const { sessionId, text, x, y, fontSize = 16, fontFamily = 'Arial', color = '#000000', align = 'left' } = req.body;

      if (!sessionId || !canvasSessions.has(sessionId)) {
        return res.status(400).json({ error: 'Invalid session ID' });
      }

      if (!text) {
        return res.status(400).json({ error: 'Text content is required' });
      }

      const session = canvasSessions.get(sessionId);
      const { ctx } = session;

      // Draw text
      ctx.fillStyle = color;
      ctx.font = `${fontSize}px ${fontFamily}`;
      ctx.textAlign = align;
      ctx.fillText(text, x, y);

      // Store element data
      session.elements.push({
        type: 'text',
        text, x, y, fontSize, fontFamily, color, align
      });

      res.json({ 
        success: true, 
        message: 'Text added successfully' 
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Add image
  async addImage(req, res) {
    try {
      console.log('Add image request:', { body: req.body, file: req.file });
      
      const { sessionId, x, y, width, height, imageUrl } = req.body;

      if (!sessionId) {
        return res.status(400).json({ error: 'Session ID is required' });
      }

      if (!canvasSessions.has(sessionId)) {
        return res.status(400).json({ error: 'Invalid session ID - session not found' });
      }

      const session = canvasSessions.get(sessionId);
      const { ctx } = session;

      let imagePath;
      let imageBuffer;
      
      // Check if file was uploaded or URL provided
      if (req.file) {
        imagePath = req.file.path;
        imageBuffer = fs.readFileSync(imagePath);
      } else if (imageUrl) {
        // If it's a URL, we need to fetch it
        if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
          const response = await fetch(imageUrl);
          const arrayBuffer = await response.arrayBuffer();
          imageBuffer = Buffer.from(arrayBuffer);
        } else {
          // Local file path
          imageBuffer = fs.readFileSync(imageUrl);
        }
        imagePath = imageUrl;
      } else {
        return res.status(400).json({ error: 'Image file or URL is required' });
      }

      // Load and draw image using @napi-rs/canvas
      const image = await loadImage(imageBuffer);
      
      // Parse coordinates and dimensions (they come as strings from FormData)
      const xPos = parseInt(x) || 0;
      const yPos = parseInt(y) || 0;
      const drawWidth = width ? parseInt(width) : image.width;
      const drawHeight = height ? parseInt(height) : image.height;
      
      console.log('Drawing image:', { xPos, yPos, drawWidth, drawHeight, imageWidth: image.width, imageHeight: image.height });
      
      ctx.drawImage(image, xPos, yPos, drawWidth, drawHeight);

      // Store element data
      session.elements.push({
        type: 'image',
        x: xPos, y: yPos, width: drawWidth, height: drawHeight, path: imagePath
      });

      res.json({ 
        success: true, 
        message: 'Image added successfully' 
      });
    } catch (error) {
      console.error('Image upload error:', error);
      res.status(500).json({ error: error.message });
    }
  }

  // Get canvas preview as base64 image
  async getPreview(req, res) {
    try {
      const { sessionId } = req.body;

      if (!sessionId || !canvasSessions.has(sessionId)) {
        return res.status(400).json({ error: 'Invalid session ID' });
      }

      const session = canvasSessions.get(sessionId);
      const { canvas } = session;

      const buffer = await canvas.encode('png');
      const base64 = buffer.toString('base64');

      res.json({ 
        success: true, 
        preview: `data:image/png;base64,${base64}` 
      });
    } catch (error) {
      console.error('Preview error:', error);
      res.status(500).json({ error: error.message });
    }
  }

  // Export canvas as PDF with optimization
  async exportPDF(req, res) {
    try {
      const { sessionId, optimize = true } = req.body;

      if (!sessionId || !canvasSessions.has(sessionId)) {
        return res.status(400).json({ error: 'Invalid session ID' });
      }

      const session = canvasSessions.get(sessionId);
      const { canvas, width, height } = session;

      // Create PDF document
      const pdfDoc = new PDFDocument({ 
        size: [width, height],
        compress: true // Enable PDF compression
      });

      // Set up response headers
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=canvas-${sessionId}.pdf`);

      // Pipe PDF to response
      pdfDoc.pipe(res);

      // Convert canvas to buffer
      let imageBuffer = await canvas.encode('png');

      // Optimize image if requested
      if (optimize) {
        imageBuffer = await sharp(imageBuffer)
          .png({ 
            quality: 80, 
            compressionLevel: 9,
            progressive: true 
          })
          .toBuffer();
      }

      // Add image to PDF
      pdfDoc.image(imageBuffer, 0, 0, {
        width: width,
        height: height
      });

      // Add metadata
      pdfDoc.info = {
        'Title': 'Canvas Export',
        'Author': 'Canvas Builder API',
        'Creator': 'Canvas Builder',
        'CreationDate': new Date()
      };

      // Finalize PDF
      pdfDoc.end();

    } catch (error) {
      console.error('PDF export error:', error);
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new CanvasController();
