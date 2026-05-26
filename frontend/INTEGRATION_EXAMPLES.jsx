// frontend/INTEGRATION_EXAMPLES.jsx
// Complete integration examples for React components

/**
 * EXAMPLE 1: Updated Job Criteria Form Integration
 * Replace the fakeApiSave function in JobCriteriaPage.jsx
 */

import { useJobApi } from './hooks/useApi';

export function JobCriteriaFormExample() {
  const { submitJobCriteria } = useJobApi();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const payload = {
        jobTitle: form.jobTitle.trim(),
        requiredSkills: form.skills,
        minCGPA: parseFloat(form.minCGPA),
        minExperience: parseFloat(form.minExperience),
        jobType: form.jobType,
        department: form.department,
        description: form.description,
      };

      // ✅ Real API call instead of fake
      const response = await submitJobCriteria(payload);

      setToast({
        type: 'success',
        message: `Job criteria saved! ID: ${response.data.id}`,
      });

      // Clear form
      setForm(initialState);
    } catch (error) {
      setToast({
        type: 'error',
        message: error.response?.data?.message || 'Failed to save job criteria',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    // ... JSX code remains the same
  );
}

/**
 * EXAMPLE 2: Updated Resume Upload Integration
 * Replace the handleAnalyze function in ResumeUploadPage.jsx
 */

import { useCandidateApi } from './hooks/useApi';

export function ResumeUploadExample() {
  const { uploadResume } = useCandidateApi();
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analyzedData, setAnalyzedData] = useState(null);

  const handleAnalyze = async () => {
    if (!uploadedFile) return;

    setUploading(true);
    setUploadProgress(0);

    try {
      // ✅ Real API call with progress tracking
      const response = await uploadResume(
        uploadedFile,
        (progress) => setUploadProgress(progress)
      );

      // Store the analysis result
      setAnalyzedData(response.data);
      setAnalyzed(true);

      // Show success message
      showToast('success', 'Resume analyzed successfully!');
    } catch (error) {
      // Handle different types of errors
      if (error.response?.status === 400) {
        showToast(
          'error',
          error.response.data.message || 'Invalid PDF or no job criteria found'
        );
      } else if (error.response?.status === 500) {
        showToast('error', 'Server error. Please try again later.');
      } else {
        showToast('error', 'Failed to analyze resume. Please try again.');
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    // ... JSX code remains the same
  );
}

/**
 * EXAMPLE 3: New Dashboard Component
 * Create this as a new component for viewing candidates
 */

import { useState, useEffect } from 'react';
import { useCandidateApi } from './hooks/useApi';

export function DashboardComponent() {
  const { fetchCandidateStats, fetchCandidates } = useCandidateApi();
  const [stats, setStats] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // ✅ Fetch both stats and candidates in parallel
      const [statsResponse, candidatesResponse] = await Promise.all([
        fetchCandidateStats(),
        fetchCandidates(),
      ]);

      setStats(statsResponse.data);
      setCandidates(candidatesResponse.data);
      setError(null);
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  if (error) {
    return (
      <div className="text-center py-8 text-red-400">
        {error}
        <button onClick={loadDashboardData} className="ml-4 underline">
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Candidates"
          value={stats?.totalCandidates || 0}
        />
        <StatCard label="Selected" value={stats?.selected || 0} color="green" />
        <StatCard label="Rejected" value={stats?.rejected || 0} color="red" />
        <StatCard
          label="Avg Score"
          value={stats?.averageScore || 0}
          color="blue"
        />
      </div>

      {/* Candidates Table */}
      <div className="bg-slate-900 rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-800">
          <h2 className="text-white font-bold text-lg">Analyzed Candidates</h2>
        </div>

        <table className="w-full text-sm">
          <thead className="bg-slate-800 border-b border-slate-700">
            <tr>
              <th className="px-6 py-3 text-left text-slate-300">Name</th>
              <th className="px-6 py-3 text-left text-slate-300">Email</th>
              <th className="px-6 py-3 text-center text-slate-300">Score</th>
              <th className="px-6 py-3 text-left text-slate-300">Status</th>
              <th className="px-6 py-3 text-left text-slate-300">
                Matched Skills
              </th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((candidate) => (
              <tr
                key={candidate._id}
                className="border-b border-slate-800 hover:bg-slate-800/50"
              >
                <td className="px-6 py-3 text-slate-300">
                  {candidate.candidateName}
                </td>
                <td className="px-6 py-3 text-slate-400">{candidate.email}</td>
                <td className="px-6 py-3 text-center">
                  <span className="font-bold text-cyan-400">
                    {candidate.score}
                  </span>
                </td>
                <td className="px-6 py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      candidate.status === 'Selected'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : candidate.status === 'Rejected'
                        ? 'bg-red-500/20 text-red-400'
                        : 'bg-yellow-500/20 text-yellow-400'
                    }`}
                  >
                    {candidate.status}
                  </span>
                </td>
                <td className="px-6 py-3">
                  <div className="flex flex-wrap gap-1">
                    {candidate.matchedSkills.slice(0, 3).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded"
                      >
                        {skill}
                      </span>
                    ))}
                    {candidate.matchedSkills.length > 3 && (
                      <span className="px-2 py-1 text-slate-400 text-xs">
                        +{candidate.matchedSkills.length - 3}
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {candidates.length === 0 && (
          <div className="text-center py-8 text-slate-400">
            No candidates found. Upload a resume to get started.
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color = 'cyan' }) {
  const colorClasses = {
    cyan: 'from-cyan-500/20 to-blue-600/20 border-cyan-500/30',
    green: 'from-emerald-500/20 to-teal-600/20 border-emerald-500/30',
    red: 'from-red-500/20 to-pink-600/20 border-red-500/30',
    blue: 'from-blue-500/20 to-indigo-600/20 border-blue-500/30',
  };

  return (
    <div
      className={`bg-gradient-to-br ${colorClasses[color]} border rounded-lg p-4`}
    >
      <p className="text-slate-400 text-sm">{label}</p>
      <p className="text-white text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}

/**
 * EXAMPLE 4: Filtering by Status
 * Component to view candidates by status
 */

export function CandidateFilterComponent() {
  const { fetchCandidatesByStatus } = useCandidateApi();
  const [selectedStatus, setSelectedStatus] = useState('Selected');
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCandidatesByStatus();
  }, [selectedStatus]);

  const loadCandidatesByStatus = async () => {
    try {
      setLoading(true);
      // ✅ Fetch candidates filtered by status
      const response = await fetchCandidatesByStatus(selectedStatus);
      setCandidates(response.data);
    } catch (error) {
      console.error('Failed to fetch candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {['Selected', 'Rejected', 'Pending'].map((status) => (
          <button
            key={status}
            onClick={() => setSelectedStatus(status)}
            className={`px-4 py-2 rounded ${
              selectedStatus === status
                ? 'bg-cyan-500 text-white'
                : 'bg-slate-700 text-slate-300'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div>
          <p className="text-slate-400 mb-4">
            Total: {candidates.length} candidates
          </p>
          {/* Render candidates here */}
        </div>
      )}
    </div>
  );
}

/**
 * EXAMPLE 5: Error Boundary for API Errors
 * Wrap your components to handle API errors gracefully
 */

import { Component } from 'react';

export class ApiErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('API Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="text-center py-8 text-red-400">
          <p>Something went wrong with the API</p>
          <p className="text-xs mt-2">{this.state.error?.message}</p>
          <button
            onClick={() => this.setState({ hasError: false })}
            className="mt-4 px-4 py-2 bg-cyan-500 text-white rounded"
          >
            Try Again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * EXAMPLE 6: Using API in Main App Component
 */

export function AppWithIntegration() {
  const [activePage, setActivePage] = useState('dashboard');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleJobCriteriaSaved = () => {
    // Refresh data when job criteria is saved
    setRefreshTrigger((t) => t + 1);
  };

  const handleResumeUploaded = () => {
    // Refresh dashboard when resume is uploaded
    setRefreshTrigger((t) => t + 1);
  };

  return (
    <ApiErrorBoundary>
      <div>
        {/* Navigation */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActivePage('dashboard')}
            className={activePage === 'dashboard' ? 'active' : ''}
          >
            Dashboard
          </button>
          <button
            onClick={() => setActivePage('job-criteria')}
            className={activePage === 'job-criteria' ? 'active' : ''}
          >
            Job Criteria
          </button>
          <button
            onClick={() => setActivePage('resume-upload')}
            className={activePage === 'resume-upload' ? 'active' : ''}
          >
            Upload Resume
          </button>
        </div>

        {/* Pages */}
        {activePage === 'dashboard' && (
          <DashboardComponent key={refreshTrigger} />
        )}
        {activePage === 'job-criteria' && (
          <JobCriteriaFormExample onSave={handleJobCriteriaSaved} />
        )}
        {activePage === 'resume-upload' && (
          <ResumeUploadExample onUploaded={handleResumeUploaded} />
        )}
      </div>
    </ApiErrorBoundary>
  );
}

export default AppWithIntegration;
