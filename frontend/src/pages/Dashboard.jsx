import { useEffect, useState } from 'react';
import { useCandidateApi } from '../hooks/useApi.js';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { fetchCandidateStats, fetchCandidates } = useCandidateApi();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);

    try {
      const [statsResponse, candidatesResponse] = await Promise.all([
        fetchCandidateStats(),
        fetchCandidates(),
      ]);

      setStats(statsResponse.data);
      setCandidates(candidatesResponse.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="panel">Loading candidate dashboard...</div>;
  }

  return (
    <section className="panel">
      <div className="dashboard-header">
        <div>
          <h2>Dashboard</h2>
          <p>Live candidate summary and screening statistics.</p>
        </div>
        <button type="button" className="secondary-button" onClick={loadData}>
          Refresh
        </button>
      </div>

      {error && <div className="notice error">{error}</div>}

      {stats ? (
        <div className="stats-grid">
          <div className="stat-card">
            <span>Total Candidates</span>
            <strong>{stats.totalCandidates}</strong>
          </div>
          <div className="stat-card">
            <span>Selected</span>
            <strong>{stats.selected}</strong>
          </div>
          <div className="stat-card">
            <span>Rejected</span>
            <strong>{stats.rejected}</strong>
          </div>
          <div className="stat-card">
            <span>Avg. Score</span>
            <strong>{stats.averageScore}%</strong>
          </div>
        </div>
      ) : (
        <p>No statistics available.</p>
      )}

      <div className="candidate-list">
        <h3>Recent candidates</h3>
        {candidates.length > 0 ? (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
                <th>Score</th>
              </tr>
            </thead>
            <tbody>
              {candidates.slice(0, 6).map((candidate) => (
                <tr key={candidate._id}>
                  <td>{candidate.candidateName || 'Unknown'}</td>
                  <td>{candidate.email || '-'}</td>
                  <td>{candidate.status}</td>
                  <td>{candidate.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No candidate records found yet.</p>
        )}
      </div>
    </section>
  );
}
