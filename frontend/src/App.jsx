import { useState } from 'react';
import JobCriteriaPage from './pages/JobCriteriaPage.jsx';
import ResumeUploadPage from './pages/ResumeUploadPage.jsx';
import Dashboard from './pages/Dashboard.jsx';

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'job', label: 'Job Criteria' },
  { id: 'upload', label: 'Upload Resume' },
];

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>AI Resume Screening System</h1>
          <p>Connect frontend to backend, submit job criteria, and screen resumes.</p>
        </div>
        <nav className="app-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activePage === item.id ? 'nav-button active' : 'nav-button'}
              onClick={() => setActivePage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="app-content">
        {activePage === 'dashboard' && <Dashboard />}
        {activePage === 'job' && <JobCriteriaPage />}
        {activePage === 'upload' && <ResumeUploadPage />}
      </main>

      <footer className="app-footer">
        <p>Backend API: {import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}</p>
      </footer>
    </div>
  );
}
