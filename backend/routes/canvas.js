const express = require('express');
const router = express.Router();
const canvasController = require('../controllers/canvasController');
const upload = require('../middleware/upload');

// Initialize canvas
router.post('/initialize', canvasController.initializeCanvas);

// Add elements
router.post('/add-rectangle', canvasController.addRectangle);
router.post('/add-circle', canvasController.addCircle);
router.post('/add-text', canvasController.addText);
router.post('/add-image', upload.single('image'), canvasController.addImage);

// Export canvas as PDF
router.post('/export-pdf', canvasController.exportPDF);

// Get canvas preview
router.post('/preview', canvasController.getPreview);

module.exports = router;
