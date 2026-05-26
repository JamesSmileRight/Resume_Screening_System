// routes/jobRoutes.js - Job Routes
import express from 'express';
import {
  createOrUpdateJob,
  getLatestJob,
  getAllJobs,
  getJobById,
} from '../controllers/jobController.js';

const router = express.Router();

// Create/Update job criteria
router.post('/', createOrUpdateJob);

// Get latest job
router.get('/', getLatestJob);

// Get all jobs
router.get('/all', getAllJobs);

// Get job by ID
router.get('/:id', getJobById);

export default router;
