import API from '../config/api.js';

export const useJobApi = () => {
  const submitJobCriteria = async (payload) => {
    const response = await API.post('/job', payload);
    return response;
  };

  const fetchLatestJob = async () => {
    const response = await API.get('/job');
    return response;
  };

  const fetchAllJobs = async () => {
    const response = await API.get('/job/all');
    return response;
  };

  const fetchJobById = async (id) => {
    const response = await API.get(`/job/${id}`);
    return response;
  };

  return {
    submitJobCriteria,
    fetchLatestJob,
    fetchAllJobs,
    fetchJobById,
  };
};

export const useCandidateApi = () => {
  const uploadResume = async (file, onUploadProgress) => {
    const formData = new FormData();
    formData.append('resume', file);

    const config = {
      headers: { 'Content-Type': 'multipart/form-data' },
    };

    if (onUploadProgress) {
      config.onUploadProgress = (progressEvent) => {
        const percentage = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        onUploadProgress(percentage);
      };
    }

    const response = await API.post('/candidates/upload', formData, config);
    return response;
  };

  const fetchCandidates = async () => {
    const response = await API.get('/candidates');
    return response;
  };

  const fetchCandidateById = async (id) => {
    const response = await API.get(`/candidates/${id}`);
    return response;
  };

  const fetchCandidateStats = async () => {
    const response = await API.get('/candidates/stats');
    return response;
  };

  const fetchCandidatesByStatus = async (status) => {
    const response = await API.get(`/candidates/status/${status}`);
    return response;
  };

  const deleteCandidate = async (id) => {
    const response = await API.delete(`/candidates/${id}`);
    return response;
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
