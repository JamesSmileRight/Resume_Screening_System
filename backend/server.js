// server.js - Main Express Server
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import jobRoutes from './routes/jobRoutes.js';
import candidateRoutes from './routes/candidateRoutes.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors()); // Enable CORS for all routes
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies

// ─── Connect Database ─────────────────────────────────────────────────────────
connectDB();

// ─── Routes ───────────────────────────────────────────────────────────────────

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Server is running ✅' });
});

// Job routes
app.use('/api/job', jobRoutes);

// Candidate routes
app.use('/api/candidates', candidateRoutes);

// Root route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'AI Resume Screening System Backend',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      jobs: 'POST /api/job, GET /api/job, GET /api/job/all',
      candidates: 'POST /api/candidates/upload, GET /api/candidates, GET /api/candidates/stats',
    },
  });
});

// ─── Error Handling ───────────────────────────────────────────────────────────

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// Global error handler
app.use((error, req, res, next) => {
  console.error('Error:', error.message);
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal server error',
  });
});

// ─── Start Server ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`💾 Database: Connected to MongoDB`);
});
