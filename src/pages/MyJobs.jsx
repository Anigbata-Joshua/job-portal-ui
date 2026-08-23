import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

export default function MyJobs() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [banner, setBanner] = useState(null);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/jobs/my');
      setJobs(res.data.jobs);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (user.companyId) load(); }, [user.companyId]);

  const setStatus = async (id, status) => {
    setBanner(null);
    try {
      await api.patch(`/jobs/${id}`, { status });
      load();
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  if (!user.companyId) {
    return (
      <div className="empty-state">
        <h3>No company yet</h3>
        <p>Create your company first, from the "My company" page.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Employer</div>
          <h1>My postings</h1>
        </div>
        <Link to="/post-job" className="btn btn-teal btn-sm">Post a job</Link>
      </div>

      {banner && <div className={`banner banner-${banner.type}`}>{banner.text}</div>}
      {error && <div className="banner banner-error">{error}</div>}
      {loading && <div className="spinner-line">Loading…</div>}

      {!loading && jobs.length === 0 && (
        <div className="empty-state">
          <h3>No postings yet</h3>
          <p>Post your first job to start receiving applications.</p>
        </div>
      )}

      <div className="list-stack">
        {jobs.map((job) => (
          <div className="card job-card" key={job._id}>
            <div>
              <div className="job-title">
                <Link to={`/jobs/${job._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>{job.title}</Link>
              </div>
              <div className="job-meta">
                <span>{job.location}</span>
                <span>{job.applicationsCount} applicant{job.applicationsCount === 1 ? '' : 's'}</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
              <StatusBadge status={job.status} />
              <div style={{ display: 'flex', gap: 6 }}>
                <Link to={`/applicants/${job._id}`} className="btn btn-ghost btn-sm">Applicants</Link>
                {job.status === 'open' ? (
                  <button className="btn btn-ghost btn-sm" onClick={() => setStatus(job._id, 'closed')}>Close</button>
                ) : job.status === 'draft' ? (
                  <button className="btn btn-teal btn-sm" onClick={() => setStatus(job._id, 'open')}>Publish</button>
                ) : (
                  <button className="btn btn-ghost btn-sm" onClick={() => setStatus(job._id, 'open')}>Reopen</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
