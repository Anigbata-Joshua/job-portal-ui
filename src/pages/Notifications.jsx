import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';

export default function Notifications() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/notifications');
      setItems(res.data.notifications);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setItems((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  const markAll = async () => {
    try {
      await api.patch('/notifications/read-all');
      setItems((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Updates</div>
          <h1>Notifications</h1>
        </div>
        {items.some((n) => !n.isRead) && (
          <button className="btn btn-ghost btn-sm" onClick={markAll}>Mark all as read</button>
        )}
      </div>

      {error && <div className="banner banner-error">{error}</div>}
      {loading && <div className="spinner-line">Loading…</div>}

      {!loading && items.length === 0 && (
        <div className="empty-state">
          <h3>Nothing here</h3>
          <p>Updates about your applications and interviews will appear in this list.</p>
        </div>
      )}

      <div className="list-stack">
        {items.map((n) => (
          <div
            className="card"
            key={n._id}
            style={{ borderLeft: n.isRead ? undefined : '3px solid var(--teal)', cursor: n.isRead ? 'default' : 'pointer' }}
            onClick={() => !n.isRead && markRead(n._id)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
              <div>
                <h3 style={{ marginBottom: 4 }}>{n.title}</h3>
                <p style={{ marginBottom: 0, color: 'var(--slate-muted)' }}>{n.message}</p>
              </div>
              {!n.isRead && <span className="badge badge-teal">New</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
