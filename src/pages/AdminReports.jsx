import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';

export default function AdminReports() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/reports/admin')
      .then((res) => setData(res.data.data))
      .catch((err) => setError(errorMessage(err)));
  }, []);

  if (error) return <div className="banner banner-error">{error}</div>;
  if (!data) return <div className="spinner-line">Loading…</div>;

  return (
    <div>
      <div className="page-eyebrow">Admin</div>
      <h1 style={{ marginBottom: 20 }}>Platform report</h1>

      <div className="stat-row">
        <div className="stat-box"><div className="stat-num">{data.totalUsers}</div><div className="stat-label">Users</div></div>
        <div className="stat-box"><div className="stat-num">{data.totalCompanies}</div><div className="stat-label">Companies</div></div>
        <div className="stat-box"><div className="stat-num">{data.totalJobs}</div><div className="stat-label">Jobs</div></div>
        <div className="stat-box"><div className="stat-num">{data.totalApplications}</div><div className="stat-label">Applications</div></div>
      </div>

      <div className="field-row">
        <div className="card" style={{ flex: 1 }}>
          <h3 style={{ marginBottom: 12 }}>Users by role</h3>
          <table className="table-simple">
            <thead><tr><th>Role</th><th>Count</th></tr></thead>
            <tbody>
              {data.usersByRole.map((r) => (
                <tr key={r.role}><td>{r.role.replace('_', ' ')}</td><td>{r.count}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card" style={{ flex: 1 }}>
          <h3 style={{ marginBottom: 12 }}>Companies</h3>
          <table className="table-simple">
            <thead><tr><th>Status</th><th>Count</th></tr></thead>
            <tbody>
              {data.companiesVerification.map((r) => (
                <tr key={String(r.isVerified)}><td>{r.isVerified ? 'Verified' : 'Pending'}</td><td>{r.count}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <h3 style={{ marginBottom: 12 }}>Jobs by status</h3>
        <table className="table-simple">
          <thead><tr><th>Status</th><th>Count</th></tr></thead>
          <tbody>
            {data.jobsByStatus.map((r) => (
              <tr key={r.status}><td>{r.status}</td><td>{r.count}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
