// controllers/jobController.js - Job Management Controller
import Job from '../models/Job.js';

/**
 * Create or Update Job Criteria
 * POST /api/job
 */
export const createOrUpdateJob = async (req, res) => {
  try {
    const { jobTitle, requiredSkills, minCGPA, minExperience, jobType, department, description } = req.body;

    // Validate required fields
    if (!jobTitle || !requiredSkills || requiredSkills.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Job title and at least one required skill are required',
      });
    }

    // Always create a new job (for MVP - simpler than updating)
    // In production, you might want to update the latest job instead
    const newJob = await Job.create({
      jobTitle: jobTitle.trim(),
      requiredSkills: requiredSkills.map((s) => s.trim()),
      minCGPA: minCGPA || 0,
      minExperience: minExperience || 0,
      jobType: jobType || 'full-time',
      department: department || 'Engineering',
      description: description || '',
    });

    console.log(`✅ Job created: ${newJob._id}`);

    res.status(201).json({
      success: true,
      message: 'Job criteria saved successfully',
      data: {
        id: newJob._id,
        jobTitle: newJob.jobTitle,
        requiredSkills: newJob.requiredSkills,
      },
    });
  } catch (error) {
    console.error('Error creating job:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to save job criteria',
      error: error.message,
    });
  }
};

/**
 * Get Latest Job Criteria
 * GET /api/job
 */
export const getLatestJob = async (req, res) => {
  try {
    // Get the most recently created job
    const job = await Job.findOne().sort({ createdAt: -1 }).exec();

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'No job criteria found',
      });
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error('Error fetching job:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch job criteria',
      error: error.message,
    });
  }
};

/**
 * Get All Jobs
 * GET /api/job/all
 */
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 }).exec();

    res.status(200).json({
      success: true,
      data: jobs,
      count: jobs.length,
    });
  } catch (error) {
    console.error('Error fetching jobs:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch jobs',
      error: error.message,
    });
  }
};

/**
 * Get Job by ID
 * GET /api/job/:id
 */
export const getJobById = async (req, res) => {
  try {
    const { id } = req.params;

    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Job not found',
      });
    }

    res.status(200).json({
      success: true,
      data: job,
    });
  } catch (error) {
    console.error('Error fetching job:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch job',
      error: error.message,
    });
  }
};
