import { useState } from 'react';
import { useCandidateApi } from '../hooks/useApi.js';

export default function ResumeUploadPage() {
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { uploadResume } = useCandidateApi();

  const handleFileChange = (event) => {
    setResult(null);
    setError(null);
    setProgress(0);
    const selectedFile = event.target.files[0];
    if (selectedFile && selectedFile.type !== 'application/pdf') {
      setError('Only PDF files are allowed.');
      setFile(null);
      return;
    }
    setFile(selectedFile);
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) {
      setError('Please select a PDF resume first.');
      return;
    }

    setLoading(true);
    setResult(null);
    setError(null);
    setProgress(0);

    try {
      const response = await uploadResume(file, setProgress);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload resume.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel">
      <h2>Upload Resume</h2>
      <p>Upload a candidate resume PDF and analyze it against the latest job criteria.</p>

      <form className="form-grid" onSubmit={handleUpload}>
        <label>
          Resume PDF
          <input type="file" accept="application/pdf" onChange={handleFileChange} />
        </label>

        {progress > 0 && (
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
            <span>{progress}%</span>
          </div>
        )}

        {error && <div className="notice error">{error}</div>}
        {result && (
          <div className="notice success">
            <strong>Analysis successful!</strong>
            <p>Candidate: {result.candidateName || 'Unknown'}</p>
            <p>Status: {result.status}</p>
            <p>Score: {result.score}</p>
            <p>Matched Skills: {result.matchedSkills?.join(', ')}</p>
            <p>Missing Skills: {result.missingSkills?.join(', ')}</p>
          </div>
        )}

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? 'Uploading...' : 'Upload & Analyze'}
        </button>
      </form>
    </section>
  );
}
