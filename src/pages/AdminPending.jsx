import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';

export default function AdminPending() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [banner, setBanner] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/companies/pending');
      setCompanies(res.data.companies);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const verify = async (id) => {
    setBanner(null);
    try {
      await api.patch(`/admin/companies/${id}/verify`);
      setBanner({ type: 'success', text: 'Company verified.' });
      load();
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  return (
    <div>
      <div className="page-eyebrow">Admin</div>
      <h1 style={{ marginBottom: 20 }}>Pending companies</h1>

      {banner && <div className={`banner banner-${banner.type}`}>{banner.text}</div>}
      {error && <div className="banner banner-error">{error}</div>}
      {loading && <div className="spinner-line">Loading…</div>}

      {!loading && companies.length === 0 && (
        <div className="empty-state">
          <h3>Nothing waiting on review</h3>
          <p>New companies will appear here until they're verified.</p>
        </div>
      )}

      <div className="list-stack">
        {companies.map((c) => (
          <div className="card job-card" key={c._id}>
            <div>
              <div className="job-title">{c.name}</div>
              <div className="job-meta">
                <span>{c.industry}</span>
                <span>{c.size}</span>
                <span>{c.createdBy?.email}</span>
              </div>
              <p style={{ marginTop: 6, marginBottom: 0, fontSize: 13.5, color: 'var(--slate-muted)' }}>{c.description}</p>
            </div>
            <button className="btn btn-teal btn-sm" onClick={() => verify(c._id)}>Verify</button>
          </div>
        ))}
      </div>
    </div>
  );
}
