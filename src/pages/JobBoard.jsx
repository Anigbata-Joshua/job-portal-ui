import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';
import JobCard from '../components/JobCard.jsx';

export default function JobBoard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({ search: '', location: '', employmentType: '' });

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (filters.search) params.search = filters.search;
      if (filters.location) params.location = filters.location;
      if (filters.employmentType) params.employmentType = filters.employmentType;
      const res = await api.get('/jobs', { params });
      setJobs(res.data.jobs);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const submitFilters = (e) => {
    e.preventDefault();
    load();
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Job board</div>
          <h1>Open roles</h1>
        </div>
      </div>

      <form className="card" style={{ marginBottom: 20 }} onSubmit={submitFilters}>
        <div className="field-row">
          <div className="field">
            <label>Keyword</label>
            <input
              placeholder="Title, skill…"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Location</label>
            <input
              placeholder="City, country…"
              value={filters.location}
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Type</label>
            <select
              value={filters.employmentType}
              onChange={(e) => setFilters({ ...filters, employmentType: e.target.value })}
            >
              <option value="">Any</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
              <option value="internship">Internship</option>
              <option value="temporary">Temporary</option>
            </select>
          </div>
        </div>
        <button className="btn btn-primary btn-sm">Search</button>
      </form>

      {error && <div className="banner banner-error">{error}</div>}
      {loading && <div className="spinner-line">Loading jobs…</div>}

      {!loading && jobs.length === 0 && (
        <div className="empty-state">
          <h3>No open roles match this search</h3>
          <p>Try clearing a filter or checking back later.</p>
        </div>
      )}

      <div className="list-stack">
        {jobs.map((job) => (
          <JobCard key={job._id} job={job} />
        ))}
      </div>
    </div>
  );
}
