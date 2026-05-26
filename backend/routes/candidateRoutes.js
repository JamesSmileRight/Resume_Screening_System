// routes/candidateRoutes.js - Candidate Routes
import express from 'express';
import multer from 'multer';
import {
  uploadAndAnalyzeResume,
  getAllCandidates,
  getCandidateById,
  getCandidatesByStatus,
  getCandidateStats,
  deleteCandidate,
} from '../controllers/candidateController.js';

const router = express.Router();

// Multer configuration for PDF uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'), false);
    }
  },
});

// Upload and analyze resume
router.post('/upload', upload.single('resume'), uploadAndAnalyzeResume);

// Get all candidates
router.get('/', getAllCandidates);

// Get candidate statistics
router.get('/stats', getCandidateStats);

// Get candidates by status
router.get('/status/:status', getCandidatesByStatus);

// Get candidate by ID
router.get('/:id', getCandidateById);

// Delete candidate
router.delete('/:id', deleteCandidate);

export default router;
