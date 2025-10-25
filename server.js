const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 5000;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('📁 Created uploads directory');
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: function (req, file, cb) {
    const allowedTypes = ['.zip', '.rar', '.apk'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only ZIP, RAR, and APK files are allowed.'));
    }
  },
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB limit
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint for copyright check
app.post('/api/check', upload.single('gameFile'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ 
        status: 'error', 
        message: 'No file uploaded' 
      });
    }

    console.log(`📦 Received file: ${req.file.originalname} (${(req.file.size / 1024).toFixed(2)} KB)`);

    // Simulate AI processing delay (500ms - 1.5s)
    const processingTime = 500 + Math.random() * 1000;

    setTimeout(() => {
      // Mock AI logic: 80% chance of no issues, 20% chance of copyright detection
      const random = Math.random();
      const result = random < 0.8 
        ? 'No copyright issues found' 
        : 'Possible copyrighted assets detected';

      console.log(`✅ Analysis complete: ${result}`);

      res.json({
        status: 'ok',
        result: result,
        filename: req.file.originalname,
        filesize: req.file.size
      });
    }, processingTime);

  } catch (error) {
    console.error('❌ Error processing file:', error);
    res.status(500).json({ 
      status: 'error', 
      message: 'Error processing file' 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 AI Game Copyright Checker server running on http://0.0.0.0:${PORT}`);
  console.log(`📁 Uploads directory: ${uploadsDir}`);
});
