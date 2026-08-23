import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';
import JobCard from '../components/JobCard.jsx';

export default function SavedJobs() {
  const [saved, setSaved] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/saved-jobs');
      setSaved(res.data.savedJobs);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const unsave = async (jobId) => {
    try {
      await api.delete(`/saved-jobs/${jobId}`);
      load();
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div>
      <div className="page-eyebrow">Bookmarks</div>
      <h1 style={{ marginBottom: 20 }}>Saved jobs</h1>

      {error && <div className="banner banner-error">{error}</div>}
      {loading && <div className="spinner-line">Loading…</div>}

      {!loading && saved.length === 0 && (
        <div className="empty-state">
          <h3>Nothing saved yet</h3>
          <p>Save a job from its listing page to find it here later.</p>
        </div>
      )}

      <div className="list-stack">
        {saved.map((s) => (
          <JobCard
            key={s._id}
            job={s.job}
            actions={
              <button className="btn btn-ghost btn-sm" onClick={() => unsave(s.job._id)}>
                Remove
              </button>
            }
          />
        ))}
      </div>
    </div>
  );
}
