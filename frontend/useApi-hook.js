// frontend/src/hooks/useApi.js
// Custom React Hooks for API calls - Copy this to your frontend

import API from '../config/api';

/**
 * Hook for Job API calls
 */
export const useJobApi = () => {
  const submitJobCriteria = async (payload) => {
    try {
      const response = await API.post('/job', payload);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const fetchLatestJob = async () => {
    try {
      const response = await API.get('/job');
      return response;
    } catch (error) {
      throw error;
    }
  };

  const fetchAllJobs = async () => {
    try {
      const response = await API.get('/job/all');
      return response;
    } catch (error) {
      throw error;
    }
  };

  const fetchJobById = async (id) => {
    try {
      const response = await API.get(`/job/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  };

  return {
    submitJobCriteria,
    fetchLatestJob,
    fetchAllJobs,
    fetchJobById,
  };
};

/**
 * Hook for Candidate/Resume API calls
 */
export const useCandidateApi = () => {
  const uploadResume = async (file, onUploadProgress) => {
    try {
      const formData = new FormData();
      formData.append('resume', file);

      // Create axios instance with custom header for multipart
      const config = {
        headers: { 'Content-Type': 'multipart/form-data' },
      };

      if (onUploadProgress) {
        config.onUploadProgress = (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          onUploadProgress(percentCompleted);
        };
      }

      const response = await API.post('/candidates/upload', formData, config);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const fetchCandidates = async () => {
    try {
      const response = await API.get('/candidates');
      return response;
    } catch (error) {
      throw error;
    }
  };

  const fetchCandidateById = async (id) => {
    try {
      const response = await API.get(`/candidates/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const fetchCandidateStats = async () => {
    try {
      const response = await API.get('/candidates/stats');
      return response;
    } catch (error) {
      throw error;
    }
  };

  const fetchCandidatesByStatus = async (status) => {
    try {
      const response = await API.get(`/candidates/status/${status}`);
      return response;
    } catch (error) {
      throw error;
    }
  };

  const deleteCandidate = async (id) => {
    try {
      const response = await API.delete(`/candidates/${id}`);
      return response;
    } catch (error) {
      throw error;
    }
  };

  return {
    uploadResume,
    fetchCandidates,
    fetchCandidateById,
    fetchCandidateStats,
    fetchCandidatesByStatus,
    deleteCandidate,
  };
};
