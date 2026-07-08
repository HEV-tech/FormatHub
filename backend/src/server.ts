import express from 'express';
import type { Express, Request, Response } from 'express';
import WebSocket, { WebSocketServer } from 'ws';
import { createServer } from 'http';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config({ path: '.env.local' });

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Setup directories
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, '../uploads');
const outputDir = process.env.OUTPUT_DIR || path.join(__dirname, '../outputs');

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// File upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '2147483648'), // 2GB
  },
});

// HTTP Routes
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.post('/upload', upload.single('file'), (req: Request, res: Response) => {
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded' });
    return;
  }
  res.json({
    success: true,
    fileId: req.file.filename,
    filename: req.file.originalname,
    size: req.file.size,
  });
});

app.post('/convert', (req: Request, res: Response) => {
  const { fileId, targetFormat } = req.body;
  res.json({
    success: true,
    message: 'Conversion started',
    jobId: `job-${Date.now()}`,
  });
});

app.post('/compress', (req: Request, res: Response) => {
  const { fileId } = req.body;
  res.json({
    success: true,
    message: 'Compression started',
    jobId: `job-${Date.now()}`,
  });
});

app.get('/formats', (req: Request, res: Response) => {
  res.json({
    formats: [
      { name: 'JPEG', extensions: ['.jpg', '.jpeg'], category: 'image' },
      { name: 'PNG', extensions: ['.png'], category: 'image' },
      { name: 'PDF', extensions: ['.pdf'], category: 'document' },
      { name: 'MP4', extensions: ['.mp4'], category: 'video' },
      { name: 'MP3', extensions: ['.mp3'], category: 'audio' },
    ],
  });
});

// HTTP Server
const server = createServer(app);

// WebSocket Server
const wss = new WebSocketServer({ server });

wss.on('connection', (ws: WebSocket) => {
  console.log('Client connected');

  ws.on('message', (data: string) => {
    try {
      const message = JSON.parse(data);
      console.log('Received:', message);

      // Echo back with progress
      ws.send(
        JSON.stringify({
          jobId: message.jobId,
          status: 'processing',
          progress: 50,
        })
      );
    } catch (error) {
      console.error('WebSocket message error:', error);
    }
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
  console.log(`✓ WebSocket available on ws://localhost:${PORT}`);
});

export default app;
