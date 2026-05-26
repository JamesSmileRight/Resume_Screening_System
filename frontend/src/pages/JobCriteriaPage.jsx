import { useState } from 'react';
import { useJobApi } from '../hooks/useApi.js';

const initialForm = {
  jobTitle: '',
  requiredSkills: '',
  minCGPA: 0,
  minExperience: 0,
  jobType: 'full-time',
  department: 'Engineering',
  description: '',
};

export default function JobCriteriaPage() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);
  const { submitJobCriteria } = useJobApi();

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const payload = {
        jobTitle: form.jobTitle.trim(),
        requiredSkills: form.requiredSkills
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        minCGPA: Number(form.minCGPA) || 0,
        minExperience: Number(form.minExperience) || 0,
        jobType: form.jobType,
        department: form.department,
        description: form.description.trim(),
      };

      if (!payload.jobTitle || payload.requiredSkills.length === 0) {
        setError('Please enter a job title and at least one required skill.');
        return;
      }

      const response = await submitJobCriteria(payload);
      setMessage(`Job criteria saved successfully. Job ID: ${response.data.id}`);
      setForm(initialForm);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save job criteria.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="panel">
      <h2>Job Criteria</h2>
      <p>Define the role and required skills for resume screening.</p>

      <form className="form-grid" onSubmit={handleSubmit}>
        <label>
          Job Title
          <input
            type="text"
            value={form.jobTitle}
            onChange={handleChange('jobTitle')}
            placeholder="Senior React Developer"
            required
          />
        </label>

        <label>
          Required Skills
          <input
            type="text"
            value={form.requiredSkills}
            onChange={handleChange('requiredSkills')}
            placeholder="React, Node.js, MongoDB"
            required
          />
          <small>Separate skills with commas.</small>
        </label>

        <label>
          Minimum CGPA
          <input
            type="number"
            step="0.1"
            min="0"
            max="4"
            value={form.minCGPA}
            onChange={handleChange('minCGPA')}
          />
        </label>

        <label>
          Minimum Experience (years)
          <input
            type="number"
            min="0"
            value={form.minExperience}
            onChange={handleChange('minExperience')}
          />
        </label>

        <label>
          Job Type
          <select value={form.jobType} onChange={handleChange('jobType')}>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>
        </label>

        <label>
          Department
          <input
            type="text"
            value={form.department}
            onChange={handleChange('department')}
            placeholder="Engineering"
          />
        </label>

        <label className="full-width">
          Job Description
          <textarea
            value={form.description}
            onChange={handleChange('description')}
            placeholder="Describe the role and responsibilities."
            rows="4"
          />
        </label>

        {message && <div className="notice success">{message}</div>}
        {error && <div className="notice error">{error}</div>}

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Save Job Criteria'}
        </button>
      </form>
    </section>
  );
}
