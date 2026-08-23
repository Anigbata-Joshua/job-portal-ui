import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';
import PipelineStepper from '../components/PipelineStepper.jsx';

export default function MyApplications() {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [banner, setBanner] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/applications/my');
      setApps(res.data.applications);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const withdraw = async (id) => {
    setBanner(null);
    try {
      await api.patch(`/applications/${id}/withdraw`);
      setBanner({ type: 'success', text: 'Application withdrawn.' });
      load();
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  return (
    <div>
      <div className="page-eyebrow">Application tracker</div>
      <h1 style={{ marginBottom: 20 }}>My applications</h1>

      {banner && <div className={`banner banner-${banner.type}`}>{banner.text}</div>}
      {error && <div className="banner banner-error">{error}</div>}
      {loading && <div className="spinner-line">Loading…</div>}

      {!loading && apps.length === 0 && (
        <div className="empty-state">
          <h3>No applications yet</h3>
          <p>Once you apply to a role, its progress shows up here.</p>
        </div>
      )}

      <div className="list-stack">
        {apps.map((app) => (
          <div className="card" key={app._id}>
            <div className="page-head" style={{ marginBottom: 10 }}>
              <div>
                <h3 style={{ marginBottom: 2 }}>{app.job?.title || 'Job'}</h3>
                <div className="job-meta" style={{ marginBottom: 0 }}>
                  <span>{app.company?.name}</span>
                  <span>{app.job?.location}</span>
                </div>
              </div>
              {!['withdrawn', 'rejected', 'offered'].includes(app.status) && (
                <button className="btn btn-danger btn-sm" onClick={() => withdraw(app._id)}>
                  Withdraw
                </button>
              )}
            </div>
            <PipelineStepper status={app.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
