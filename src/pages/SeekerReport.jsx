import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';

export default function SeekerReport() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/reports/seeker')
      .then((res) => setData(res.data.data))
      .catch((err) => setError(errorMessage(err)));
  }, []);

  if (error) return <div className="banner banner-error">{error}</div>;
  if (!data) return <div className="spinner-line">Loading…</div>;

  return (
    <div>
      <div className="page-eyebrow">Job Seeker</div>
      <h1 style={{ marginBottom: 20 }}>Your activity</h1>

      <div className="stat-row">
        <div className="stat-box"><div className="stat-num">{data.totalApplications}</div><div className="stat-label">Applications sent</div></div>
        <div className="stat-box"><div className="stat-num">{data.upcomingInterviews}</div><div className="stat-label">Upcoming interviews</div></div>
        <div className="stat-box"><div className="stat-num">{data.savedJobsCount}</div><div className="stat-label">Saved jobs</div></div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Applications by status</h3>
        {data.applicationsBreakdown.length === 0 ? (
          <p style={{ color: 'var(--slate-muted)' }}>You haven't applied to anything yet.</p>
        ) : (
          <table className="table-simple">
            <thead><tr><th>Status</th><th>Count</th></tr></thead>
            <tbody>
              {data.applicationsBreakdown.map((row) => (
                <tr key={row.status}><td>{row.status.replace('_', ' ')}</td><td>{row.count}</td></tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
