import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
 console.log(import.meta.env.VITE_API_URL);
 
function App() {
  const canvasRef = useRef(null);
  const [sessionId, setSessionId] = useState(null);
  const [canvasWidth, setCanvasWidth] = useState(800);
  const [canvasHeight, setCanvasHeight] = useState(600);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  
  // Canvas elements array
  const [canvasElements, setCanvasElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
  // Text editing state
  const [isEditingText, setIsEditingText] = useState(false);
  const [editingTextValue, setEditingTextValue] = useState('');
  const [textInputPosition, setTextInputPosition] = useState({ x: 0, y: 0 });

  // Rectangle state
  const [rectX, setRectX] = useState(50);
  const [rectY, setRectY] = useState(50);
  const [rectWidth, setRectWidth] = useState(200);
  const [rectHeight, setRectHeight] = useState(100);
  const [rectFillColor, setRectFillColor] = useState('#3498db');
  const [rectStrokeColor, setRectStrokeColor] = useState('#2c3e50');
  const [rectStrokeWidth, setRectStrokeWidth] = useState(2);

  // Circle state
  const [circleX, setCircleX] = useState(400);
  const [circleY, setCircleY] = useState(300);
  const [circleRadius, setCircleRadius] = useState(80);
  const [circleFillColor, setCircleFillColor] = useState('#e74c3c');
  const [circleStrokeColor, setCircleStrokeColor] = useState('#c0392b');
  const [circleStrokeWidth, setCircleStrokeWidth] = useState(2);

  // Text state
  const [text, setText] = useState('Hello Canvas!');
  const [textX, setTextX] = useState(300);
  const [textY, setTextY] = useState(500);
  const [fontSize, setFontSize] = useState(32);
  const [fontFamily, setFontFamily] = useState('Arial');
  const [textColor, setTextColor] = useState('#2c3e50');

  // Image state
  const [imageFile, setImageFile] = useState(null);
  const [imageX, setImageX] = useState(550);
  const [imageY, setImageY] = useState(50);
  const [imageWidth, setImageWidth] = useState(200);
  const [imageHeight, setImageHeight] = useState(150);

  const showMessage = (msg, duration = 3000) => {
    setMessage(msg);
    setTimeout(() => setMessage(''), duration);
  };

  // Draw canvas locally
  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    
    // Draw all elements
    canvasElements.forEach((element, index) => {
      const isSelected = selectedElement === index;
      
      if (element.type === 'rectangle') {
        ctx.fillStyle = element.fillColor || '#3498db';
        ctx.fillRect(element.x, element.y, element.width, element.height);
        
        if (element.strokeColor) {
          ctx.strokeStyle = element.strokeColor;
          ctx.lineWidth = element.strokeWidth || 1;
          ctx.strokeRect(element.x, element.y, element.width, element.height);
        }
        
        if (isSelected) {
          drawSelectionBox(ctx, element.x, element.y, element.width, element.height);
        }
      } else if (element.type === 'circle') {
        ctx.beginPath();
        ctx.arc(element.x, element.y, element.radius, 0, 2 * Math.PI);
        
        if (element.fillColor) {
          ctx.fillStyle = element.fillColor;
          ctx.fill();
        }
        
        if (element.strokeColor) {
          ctx.strokeStyle = element.strokeColor;
          ctx.lineWidth = element.strokeWidth || 1;
          ctx.stroke();
        }
        
        if (isSelected) {
          const size = element.radius * 2;
          drawSelectionBox(ctx, element.x - element.radius, element.y - element.radius, size, size);
        }
      } else if (element.type === 'text') {
        ctx.fillStyle = element.color || '#000000';
        ctx.font = `${element.fontSize}px ${element.fontFamily}`;
        ctx.textAlign = element.align || 'left';
        ctx.fillText(element.text, element.x, element.y);
        
        if (isSelected) {
          const metrics = ctx.measureText(element.text);
          drawSelectionBox(ctx, element.x, element.y - element.fontSize, metrics.width, element.fontSize);
        }
      } else if (element.type === 'image' && element.imageObj) {
        ctx.drawImage(element.imageObj, element.x, element.y, element.width, element.height);
        
        if (isSelected) {
          drawSelectionBox(ctx, element.x, element.y, element.width, element.height);
        }
      }
    });
  };
  
  const drawSelectionBox = (ctx, x, y, width, height) => {
    ctx.strokeStyle = '#2196F3';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(x, y, width, height);
    ctx.setLineDash([]);
    
    // Draw resize handle
    const handleSize = 8;
    ctx.fillStyle = '#2196F3';
    ctx.fillRect(x + width - handleSize/2, y + height - handleSize/2, handleSize, handleSize);
  };
  
  useEffect(() => {
    drawCanvas();
  }, [canvasElements, selectedElement, canvasWidth, canvasHeight]);
  
  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't delete element if user is editing text
      if (isEditingText) return;
      
      if (selectedElement !== null && (e.key === 'Delete' || e.key === 'Backspace')) {
        setCanvasElements(prev => prev.filter((_, index) => index !== selectedElement));
        setSelectedElement(null);
        showMessage('Element deleted!');
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedElement, isEditingText]);

  // Initialize Canvas
  const initializeCanvas = async () => {
    try {
      setLoading(true);
      const response = await axios.post(`${API_URL}/canvas/initialize`, {
        width: canvasWidth,
        height: canvasHeight
      });
      setSessionId(response.data.sessionId);
      setCanvasElements([]);
      showMessage('Canvas initialized successfully!');
    } catch (error) {
      showMessage('Error initializing canvas: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Mouse event handlers
  const getMousePos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };
  
  const isInsideElement = (mouseX, mouseY, element) => {
    if (element.type === 'rectangle') {
      return mouseX >= element.x && mouseX <= element.x + element.width &&
             mouseY >= element.y && mouseY <= element.y + element.height;
    } else if (element.type === 'circle') {
      const dx = mouseX - element.x;
      const dy = mouseY - element.y;
      return Math.sqrt(dx * dx + dy * dy) <= element.radius;
    } else if (element.type === 'text') {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.font = `${element.fontSize}px ${element.fontFamily}`;
      const metrics = ctx.measureText(element.text);
      return mouseX >= element.x && mouseX <= element.x + metrics.width &&
             mouseY >= element.y - element.fontSize && mouseY <= element.y;
    } else if (element.type === 'image') {
      return mouseX >= element.x && mouseX <= element.x + element.width &&
             mouseY >= element.y && mouseY <= element.y + element.height;
    }
    return false;
  };
  
  const isOnResizeHandle = (mouseX, mouseY, element) => {
    if (element.type === 'circle') {
      const handleX = element.x + element.radius;
      const handleY = element.y + element.radius;
      return Math.abs(mouseX - handleX) < 8 && Math.abs(mouseY - handleY) < 8;
    }
    
    if (element.type === 'rectangle' || element.type === 'image') {
      const handleX = element.x + element.width;
      const handleY = element.y + element.height;
      return Math.abs(mouseX - handleX) < 8 && Math.abs(mouseY - handleY) < 8;
    }
    
    if (element.type === 'text') {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      ctx.font = `${element.fontSize}px ${element.fontFamily}`;
      const metrics = ctx.measureText(element.text);
      const handleX = element.x + metrics.width;
      const handleY = element.y;
      return Math.abs(mouseX - handleX) < 8 && Math.abs(mouseY - handleY) < 8;
    }
    
    return false;
  };
  
  const handleCanvasMouseDown = (e) => {
    const pos = getMousePos(e);
    
    // Check if clicking on selected element's resize handle
    if (selectedElement !== null && isOnResizeHandle(pos.x, pos.y, canvasElements[selectedElement])) {
      setIsResizing(true);
      setDragStart(pos);
      return;
    }
    
    // Check if clicking on any element
    for (let i = canvasElements.length - 1; i >= 0; i--) {
      if (isInsideElement(pos.x, pos.y, canvasElements[i])) {
        setSelectedElement(i);
        setIsDragging(true);
        setDragStart(pos);
        return;
      }
    }
    
    // Clicked on empty space
    setSelectedElement(null);
  };
  
  const handleCanvasMouseMove = (e) => {
    const pos = getMousePos(e);
    
    if (isDragging && selectedElement !== null) {
      const dx = pos.x - dragStart.x;
      const dy = pos.y - dragStart.y;
      
      setCanvasElements(prev => {
        const updated = [...prev];
        const element = { ...updated[selectedElement] };
        element.x += dx;
        element.y += dy;
        updated[selectedElement] = element;
        return updated;
      });
      
      setDragStart(pos);
    } else if (isResizing && selectedElement !== null) {
      const element = canvasElements[selectedElement];
      const dx = pos.x - dragStart.x;
      const dy = pos.y - dragStart.y;
      
      setCanvasElements(prev => {
        const updated = [...prev];
        const el = { ...updated[selectedElement] };
        
        if (el.type === 'rectangle' || el.type === 'image') {
          el.width = Math.max(20, el.width + dx);
          el.height = Math.max(20, el.height + dy);
        } else if (el.type === 'circle') {
          const newRadius = Math.max(10, el.radius + (dx + dy) / 2);
          el.radius = newRadius;
        } else if (el.type === 'text') {
          // Resize text by changing font size based on height change
          const sizeChange = (dx + dy) / 2;
          el.fontSize = Math.max(8, Math.min(200, el.fontSize + sizeChange));
        }
        
        updated[selectedElement] = el;
        return updated;
      });
      
      setDragStart(pos);
    }
    
    // Change cursor
    if (selectedElement !== null && isOnResizeHandle(pos.x, pos.y, canvasElements[selectedElement])) {
      canvasRef.current.style.cursor = 'nwse-resize';
    } else if (selectedElement !== null && isInsideElement(pos.x, pos.y, canvasElements[selectedElement])) {
      canvasRef.current.style.cursor = 'move';
    } else {
      canvasRef.current.style.cursor = 'default';
    }
  };
  
  const handleCanvasMouseUp = () => {
    setIsDragging(false);
    setIsResizing(false);
  };
  
  const handleCanvasDoubleClick = (e) => {
    e.preventDefault();
    const pos = getMousePos(e);
    
    // Check if double-clicking on text element
    for (let i = canvasElements.length - 1; i >= 0; i--) {
      const element = canvasElements[i];
      if (element.type === 'text' && isInsideElement(pos.x, pos.y, element)) {
        setSelectedElement(i);
        setIsEditingText(true);
        setEditingTextValue(element.text);
        
        // Position the input box at the text location
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        setTextInputPosition({
          x: rect.left + element.x,
          y: rect.top + element.y - element.fontSize
        });
        
        // Focus will be set via useEffect
        setTimeout(() => {
          const input = document.getElementById('text-editor-input');
          if (input) {
            input.focus();
            input.select();
          }
        }, 10);
        
        return;
      }
    }
  };
  
  const handleTextEditComplete = () => {
    if (selectedElement !== null && editingTextValue.trim()) {
      setCanvasElements(prev => {
        const updated = [...prev];
        updated[selectedElement] = {
          ...updated[selectedElement],
          text: editingTextValue
        };
        return updated;
      });
      showMessage('Text updated!');
    }
    setIsEditingText(false);
    setEditingTextValue('');
  };
  
  const handleTextEditKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleTextEditComplete();
    } else if (e.key === 'Escape') {
      setIsEditingText(false);
      setEditingTextValue('');
    }
  };

  // Update preview
  const updatePreview = async (sid = sessionId) => {
    if (!sid) return;
    try {
      const response = await axios.post(`${API_URL}/canvas/preview`, { sessionId: sid });
      setPreviewImage(response.data.preview);
    } catch (error) {
      console.error('Error updating preview:', error);
    }
  };

  // Add Rectangle
  const addRectangle = () => {
    if (!sessionId) {
      showMessage('Please initialize canvas first!');
      return;
    }
    
    const newElement = {
      type: 'rectangle',
      x: rectX,
      y: rectY,
      width: rectWidth,
      height: rectHeight,
      fillColor: rectFillColor,
      strokeColor: rectStrokeColor,
      strokeWidth: rectStrokeWidth
    };
    
    setCanvasElements(prev => [...prev, newElement]);
    showMessage('Rectangle added! Drag to move, resize from bottom-right corner.');
  };

  // Add Circle
  const addCircle = () => {
    if (!sessionId) {
      showMessage('Please initialize canvas first!');
      return;
    }
    
    const newElement = {
      type: 'circle',
      x: circleX,
      y: circleY,
      radius: circleRadius,
      fillColor: circleFillColor,
      strokeColor: circleStrokeColor,
      strokeWidth: circleStrokeWidth
    };
    
    setCanvasElements(prev => [...prev, newElement]);
    showMessage('Circle added! Drag to move, resize from bottom-right corner.');
  };

  // Add Text
  const addText = () => {
    if (!sessionId) {
      showMessage('Please initialize canvas first!');
      return;
    }
    
    const newElement = {
      type: 'text',
      text,
      x: textX,
      y: textY,
      fontSize,
      fontFamily,
      color: textColor,
      align: 'left'
    };
    
    setCanvasElements(prev => [...prev, newElement]);
    showMessage('Text added! Drag to move.');
  };

  // Add Image
  const addImage = () => {
    if (!sessionId) {
      showMessage('Please initialize canvas first!');
      return;
    }
    if (!imageFile) {
      showMessage('Please select an image file!');
      return;
    }
    
    // Load image locally for canvas display
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const newElement = {
          type: 'image',
          x: imageX,
          y: imageY,
          width: imageWidth,
          height: imageHeight,
          imageObj: img,
          file: imageFile
        };
        
        setCanvasElements(prev => [...prev, newElement]);
        showMessage('Image added! Drag to move, resize from bottom-right corner.');
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(imageFile);
  };

  // Export PDF
  const exportPDF = async () => {
    if (!sessionId) {
      showMessage('Please initialize canvas first!');
      return;
    }
    if (canvasElements.length === 0) {
      showMessage('Add some elements before exporting!');
      return;
    }
    
    try {
      setLoading(true);
      showMessage('Building canvas on server...');
      
      // Send all elements to backend
      for (const element of canvasElements) {
        if (element.type === 'rectangle') {
          await axios.post(`${API_URL}/canvas/add-rectangle`, {
            sessionId,
            x: Math.round(element.x),
            y: Math.round(element.y),
            width: Math.round(element.width),
            height: Math.round(element.height),
            fillColor: element.fillColor,
            strokeColor: element.strokeColor,
            strokeWidth: element.strokeWidth
          });
        } else if (element.type === 'circle') {
          await axios.post(`${API_URL}/canvas/add-circle`, {
            sessionId,
            x: Math.round(element.x),
            y: Math.round(element.y),
            radius: Math.round(element.radius),
            fillColor: element.fillColor,
            strokeColor: element.strokeColor,
            strokeWidth: element.strokeWidth
          });
        } else if (element.type === 'text') {
          await axios.post(`${API_URL}/canvas/add-text`, {
            sessionId,
            text: element.text,
            x: Math.round(element.x),
            y: Math.round(element.y),
            fontSize: element.fontSize,
            fontFamily: element.fontFamily,
            color: element.color
          });
        } else if (element.type === 'image' && element.file) {
          const formData = new FormData();
          formData.append('image', element.file);
          formData.append('sessionId', sessionId);
          formData.append('x', Math.round(element.x));
          formData.append('y', Math.round(element.y));
          formData.append('width', Math.round(element.width));
          formData.append('height', Math.round(element.height));
          
          await axios.post(`${API_URL}/canvas/add-image`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
          });
        }
      }
      
      showMessage('Exporting PDF...');
      
      // Now export PDF
      const response = await axios.post(`${API_URL}/canvas/export-pdf`, 
        { sessionId, optimize: true },
        { responseType: 'blob' }
      );
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `canvas-${sessionId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      showMessage('PDF exported successfully!');
    } catch (error) {
      showMessage('Error exporting PDF: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎨 Canvas Builder</h1>
        <p>Create beautiful designs and export as PDF</p>
      </header>

      {message && <div className="message">{message}</div>}

      <div className="container">
        <div className="controls-panel">
          <div className="section">
            <h2>Canvas Settings</h2>
            <div className="input-group">
              <label>Width:</label>
              <input
                type="number"
                value={canvasWidth}
                onChange={(e) => setCanvasWidth(Number(e.target.value))}
                disabled={sessionId !== null}
              />
            </div>
            <div className="input-group">
              <label>Height:</label>
              <input
                type="number"
                value={canvasHeight}
                onChange={(e) => setCanvasHeight(Number(e.target.value))}
                disabled={sessionId !== null}
              />
            </div>
            <button onClick={initializeCanvas} disabled={sessionId !== null || loading}>
              {sessionId ? 'Canvas Initialized' : 'Initialize Canvas'}
            </button>
          </div>

          <div className="section">
            <h2>Add Rectangle</h2>
            <div className="input-row">
              <div className="input-group">
                <label>X:</label>
                <input type="number" value={rectX} onChange={(e) => setRectX(Number(e.target.value))} />
              </div>
              <div className="input-group">
                <label>Y:</label>
                <input type="number" value={rectY} onChange={(e) => setRectY(Number(e.target.value))} />
              </div>
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>Width:</label>
                <input type="number" value={rectWidth} onChange={(e) => setRectWidth(Number(e.target.value))} />
              </div>
              <div className="input-group">
                <label>Height:</label>
                <input type="number" value={rectHeight} onChange={(e) => setRectHeight(Number(e.target.value))} />
              </div>
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>Fill:</label>
                <input type="color" value={rectFillColor} onChange={(e) => setRectFillColor(e.target.value)} />
              </div>
              <div className="input-group">
                <label>Stroke:</label>
                <input type="color" value={rectStrokeColor} onChange={(e) => setRectStrokeColor(e.target.value)} />
              </div>
            </div>
            <button onClick={addRectangle} disabled={!sessionId || loading}>Add Rectangle</button>
          </div>

          <div className="section">
            <h2>Add Circle</h2>
            <div className="input-row">
              <div className="input-group">
                <label>Center X:</label>
                <input type="number" value={circleX} onChange={(e) => setCircleX(Number(e.target.value))} />
              </div>
              <div className="input-group">
                <label>Center Y:</label>
                <input type="number" value={circleY} onChange={(e) => setCircleY(Number(e.target.value))} />
              </div>
            </div>
            <div className="input-group">
              <label>Radius:</label>
              <input type="number" value={circleRadius} onChange={(e) => setCircleRadius(Number(e.target.value))} />
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>Fill:</label>
                <input type="color" value={circleFillColor} onChange={(e) => setCircleFillColor(e.target.value)} />
              </div>
              <div className="input-group">
                <label>Stroke:</label>
                <input type="color" value={circleStrokeColor} onChange={(e) => setCircleStrokeColor(e.target.value)} />
              </div>
            </div>
            <button onClick={addCircle} disabled={!sessionId || loading}>Add Circle</button>
          </div>

          <div className="section">
            <h2>Add Text</h2>
            <div className="input-group">
              <label>Text:</label>
              <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>X:</label>
                <input type="number" value={textX} onChange={(e) => setTextX(Number(e.target.value))} />
              </div>
              <div className="input-group">
                <label>Y:</label>
                <input type="number" value={textY} onChange={(e) => setTextY(Number(e.target.value))} />
              </div>
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>Size:</label>
                <input type="number" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} />
              </div>
              <div className="input-group">
                <label>Font:</label>
                <select value={fontFamily} onChange={(e) => setFontFamily(e.target.value)}>
                  <option value="Arial">Arial</option>
                  <option value="Helvetica">Helvetica</option>
                  <option value="Times New Roman">Times New Roman</option>
                  <option value="Courier New">Courier New</option>
                </select>
              </div>
            </div>
            <div className="input-group">
              <label>Color:</label>
              <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
            </div>
            <button onClick={addText} disabled={!sessionId || loading}>Add Text</button>
          </div>

          <div className="section">
            <h2>Add Image</h2>
            <div className="input-group">
              <label>Image File:</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files[0])} 
              />
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>X:</label>
                <input type="number" value={imageX} onChange={(e) => setImageX(Number(e.target.value))} />
              </div>
              <div className="input-group">
                <label>Y:</label>
                <input type="number" value={imageY} onChange={(e) => setImageY(Number(e.target.value))} />
              </div>
            </div>
            <div className="input-row">
              <div className="input-group">
                <label>Width:</label>
                <input type="number" value={imageWidth} onChange={(e) => setImageWidth(Number(e.target.value))} />
              </div>
              <div className="input-group">
                <label>Height:</label>
                <input type="number" value={imageHeight} onChange={(e) => setImageHeight(Number(e.target.value))} />
              </div>
            </div>
            <button onClick={addImage} disabled={!sessionId || loading}>Add Image</button>
          </div>

          <div className="section export-section">
            <button 
              className="export-btn" 
              onClick={exportPDF} 
              disabled={!sessionId || loading}
            >
              📥 Export as PDF
            </button>
          </div>
        </div>

        <div className="preview-panel">
          <h2>Interactive Canvas</h2>
          <div className="canvas-container">
            {sessionId ? (
              <>
                <div style={{ position: 'relative' }}>
                  <canvas
                    ref={canvasRef}
                    width={canvasWidth}
                    height={canvasHeight}
                    onMouseDown={handleCanvasMouseDown}
                    onMouseMove={handleCanvasMouseMove}
                    onMouseUp={handleCanvasMouseUp}
                    onMouseLeave={handleCanvasMouseUp}
                    onDoubleClick={handleCanvasDoubleClick}
                  />
                  
                  {isEditingText && selectedElement !== null && (
                    <div
                      style={{
                        position: 'fixed',
                        left: textInputPosition.x + 'px',
                        top: textInputPosition.y + 'px',
                        zIndex: 1000
                      }}
                    >
                      <input
                        id="text-editor-input"
                        type="text"
                        value={editingTextValue}
                        onChange={(e) => setEditingTextValue(e.target.value)}
                        onBlur={handleTextEditComplete}
                        onKeyDown={handleTextEditKeyDown}
                        style={{
                          fontSize: canvasElements[selectedElement].fontSize + 'px',
                          fontFamily: canvasElements[selectedElement].fontFamily,
                          color: canvasElements[selectedElement].color,
                          border: '2px solid #2196F3',
                          padding: '2px 5px',
                          outline: 'none',
                          minWidth: '100px',
                          background: 'white'
                        }}
                      />
                    </div>
                  )}
                </div>
                
                <div className="canvas-instructions">
                  <p>🖱️ Click to select • Drag to move • Resize from corner • Double-click text to edit • Delete/Backspace to remove</p>
                  <p>{canvasElements.length} element(s) on canvas</p>
                </div>
              </>
            ) : (
              <div className="preview-placeholder">
                <p>Initialize canvas to start designing</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {loading && <div className="loading-overlay">Processing...</div>}
    </div>
  );
}

export default App;
