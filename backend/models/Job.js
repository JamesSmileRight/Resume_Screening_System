// models/Job.js - Job Schema
import mongoose from 'mongoose';

const jobSchema = new mongoose.Schema(
  {
    jobTitle: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
    },
    requiredSkills: {
      type: [String],
      default: [],
    },
    minCGPA: {
      type: Number,
      default: 0,
      min: 0,
      max: 4,
    },
    minExperience: {
      type: Number,
      default: 0,
      min: 0,
    },
    jobType: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship'],
      default: 'full-time',
    },
    department: {
      type: String,
      default: 'Engineering',
    },
    description: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

const Job = mongoose.model('Job', jobSchema);

export default Job;
