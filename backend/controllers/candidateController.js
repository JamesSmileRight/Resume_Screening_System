// controllers/candidateController.js - Resume Upload & Analysis Controller
import Candidate from '../models/Candidate.js';
import Job from '../models/Job.js';
import {
  analyzeResume,
  extractCandidateName,
  extractEmail,
  extractPhone,
} from '../utils/analyzeResume.js';
import pdfParse from 'pdf-parse';

/**
 * Upload and Analyze Resume
 * POST /api/candidates/upload
 * Expects: FormData with 'resume' PDF file
 */
export const uploadAndAnalyzeResume = async (req, res) => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No resume file provided',
      });
    }

    // Get the latest job criteria
    const latestJob = await Job.findOne().sort({ createdAt: -1 }).exec();

    if (!latestJob) {
      return res.status(400).json({
        success: false,
        message: 'No job criteria found. Please create job criteria first.',
      });
    }

    // Parse PDF file
    let resumeText = '';
    try {
      const pdfData = await pdfParse(req.file.buffer);
      resumeText = pdfData.text;
    } catch (pdfError) {
      return res.status(400).json({
        success: false,
        message: 'Failed to parse PDF. Please ensure it is a valid PDF file.',
        error: pdfError.message,
      });
    }

    // Extract candidate information
    const candidateName = extractCandidateName(resumeText);
    const email = extractEmail(resumeText);
    const phone = extractPhone(resumeText);

    // Analyze resume against job criteria
    const analysis = analyzeResume(resumeText, latestJob.requiredSkills);

    // Create candidate record
    const candidate = await Candidate.create({
      candidateName,
      resumeText,
      resumeFile: req.file.originalname,
      matchedSkills: analysis.matchedSkills,
      missingSkills: analysis.missingSkills,
      score: analysis.score,
      status: analysis.status,
      email,
      phone,
      jobId: latestJob._id,
    });

    console.log(`✅ Candidate analyzed: ${candidate._id}`);

    // Return analysis result
    res.status(200).json({
      success: true,
      message: 'Resume analyzed successfully',
      data: {
        candidateId: candidate._id,
        candidateName: candidate.candidateName,
        email: candidate.email,
        phone: candidate.phone,
        matchedSkills: candidate.matchedSkills,
        missingSkills: candidate.missingSkills,
        score: candidate.score,
        status: candidate.status,
        jobId: latestJob._id,
        jobTitle: latestJob.jobTitle,
      },
    });
  } catch (error) {
    console.error('Error processing resume:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to analyze resume',
      error: error.message,
    });
  }
};

/**
 * Get All Candidates
 * GET /api/candidates
 */
export const getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find()
      .populate('jobId', 'jobTitle requiredSkills')
      .sort({ createdAt: -1 })
      .exec();

    res.status(200).json({
      success: true,
      data: candidates,
      count: candidates.length,
    });
  } catch (error) {
    console.error('Error fetching candidates:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch candidates',
      error: error.message,
    });
  }
};

/**
 * Get Candidate by ID
 * GET /api/candidates/:id
 */
export const getCandidateById = async (req, res) => {
  try {
    const { id } = req.params;

    const candidate = await Candidate.findById(id).populate(
      'jobId',
      'jobTitle requiredSkills'
    );

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: 'Candidate not found',
      });
    }

    res.status(200).json({
      success: true,
      data: candidate,
    });
  } catch (error) {
    console.error('Error fetching candidate:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch candidate',
      error: error.message,
    });
  }
};

/**
 * Get Candidates by Status
 * GET /api/candidates/status/:status
 */
export const getCandidatesByStatus = async (req, res) => {
  try {
    const { status } = req.params;

    const validStatuses = ['Selected', 'Rejected', 'Pending'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
      });
    }

    const candidates = await Candidate.find({ status })
      .populate('jobId', 'jobTitle requiredSkills')
      .sort({ score: -1 })
      .exec();

    res.status(200).json({
      success: true,
      data: candidates,
      count: candidates.length,
    });
  } catch (error) {
    console.error('Error fetching candidates:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch candidates',
      error: error.message,
    });
  }
};

/**
 * Get Candidate Statistics/Dashboard Data
 * GET /api/candidates/stats
 */
export const getCandidateStats = async (req, res) => {
  try {
    const totalCandidates = await Candidate.countDocuments();
    const selected = await Candidate.countDocuments({ status: 'Selected' });
    const rejected = await Candidate.countDocuments({ status: 'Rejected' });
    const pending = await Candidate.countDocuments({ status: 'Pending' });

    // Get average score
    const avgScoreData = await Candidate.aggregate([
      {
        $group: {
          _id: null,
          averageScore: { $avg: '$score' },
          maxScore: { $max: '$score' },
          minScore: { $min: '$score' },
        },
      },
    ]);

    const averageScore =
      avgScoreData.length > 0 ? avgScoreData[0].averageScore : 0;
    const maxScore = avgScoreData.length > 0 ? avgScoreData[0].maxScore : 0;
    const minScore = avgScoreData.length > 0 ? avgScoreData[0].minScore : 0;

    res.status(200).json({
      success: true,
      data: {
        totalCandidates,
        selected,
        rejected,
        pending,
        averageScore: Math.round(averageScore),
        maxScore,
        minScore,
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics',
      error: error.message,
    });
  }
};

/**
 * Delete Candidate
 * DELETE /api/candidates/:id
 */
export const deleteCandidate = async (req, res) => {
  try {
    const { id } = req.params;

    const candidate = await Candidate.findByIdAndDelete(id);

    if (!candidate) {
      return res.status(404).json({
        success: false,
        message: 'Candidate not found',
      });
    }

    console.log(`✅ Candidate deleted: ${id}`);

    res.status(200).json({
      success: true,
      message: 'Candidate deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting candidate:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to delete candidate',
      error: error.message,
    });
  }
};
