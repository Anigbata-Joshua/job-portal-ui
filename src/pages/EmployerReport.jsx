import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';

export default function EmployerReport() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/reports/employer')
      .then((res) => setData(res.data.data))
      .catch((err) => setError(errorMessage(err)));
  }, []);

  if (error) return <div className="banner banner-error">{error}</div>;
  if (!data) return <div className="spinner-line">Loading…</div>;

  return (
    <div>
      <div className="page-eyebrow">Employer</div>
      <h1 style={{ marginBottom: 20 }}>Report</h1>

      <div className="stat-row">
        <div className="stat-box"><div className="stat-num">{data.jobsCount}</div><div className="stat-label">Jobs posted</div></div>
        <div className="stat-box"><div className="stat-num">{data.totalApplications}</div><div className="stat-label">Total applications</div></div>
        <div className="stat-box"><div className="stat-num">{data.upcomingInterviews}</div><div className="stat-label">Upcoming interviews</div></div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Applications by status</h3>
        {data.applicationsBreakdown.length === 0 ? (
          <p style={{ color: 'var(--slate-muted)' }}>No applications yet.</p>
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
