import express, { type Express, type Request } from "express";
import { createServer, type Server } from "http";
import multer, { type FileFilterCallback } from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Extend Express Request to include file property from multer
declare global {
  namespace Express {
    interface Request {
      file?: Express.Multer.File;
    }
  }
}

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log('📁 Created uploads directory');
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (_req: Request, _file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) {
    cb(null, uploadsDir);
  },
  filename: function (_req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: function (_req: Request, file: Express.Multer.File, cb: FileFilterCallback) {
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

export async function registerRoutes(app: Express): Promise<Server> {
  // Serve static files from public directory
  const publicPath = path.join(__dirname, '..', 'public');
  app.use(express.static(publicPath));

  // Root route - serve the main HTML file
  app.get('/', (req, res) => {
    const indexPath = path.join(publicPath, 'index.html');
    if (fs.existsSync(indexPath)) {
      res.sendFile(indexPath);
    } else {
      res.status(404).send('Public HTML file not found');
    }
  });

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
          filename: req.file!.originalname,
          filesize: req.file!.size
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
    res.json({ status: 'ok', message: 'AI Game Copyright Checker is running' });
  });

  const httpServer = createServer(app);

  return httpServer;
}
