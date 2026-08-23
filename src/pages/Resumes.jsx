import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';

export default function Resumes() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState(null);

  const [file, setFile] = useState(null);
  const [title, setTitle] = useState('');
  const [uploading, setUploading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/resumes/my');
      setResumes(res.data.resumes);
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const upload = async (e) => {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    setBanner(null);
    try {
      const fd = new FormData();
      fd.append('resume', file);
      fd.append('title', title);
      await api.post('/resumes', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setBanner({ type: 'success', text: 'Resume uploaded.' });
      setFile(null);
      setTitle('');
      load();
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    } finally {
      setUploading(false);
    }
  };

  const setDefault = async (id) => {
    try {
      await api.patch(`/resumes/${id}/default`);
      load();
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`/resumes/${id}`);
      load();
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  return (
    <div>
      <div className="page-eyebrow">Documents</div>
      <h1 style={{ marginBottom: 20 }}>Resumes</h1>

      {banner && <div className={`banner banner-${banner.type}`}>{banner.text}</div>}

      <form className="card" style={{ marginBottom: 20 }} onSubmit={upload}>
        <h3 style={{ marginBottom: 14 }}>Upload a resume</h3>
        <div className="field">
          <label>Title</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Backend Developer Resume" />
        </div>
        <div className="field">
          <label>File (PDF or Word)</label>
          <input type="file" accept=".pdf,.doc,.docx" required onChange={(e) => setFile(e.target.files[0])} />
        </div>
        <button className="btn btn-primary btn-sm" disabled={uploading}>
          {uploading ? 'Uploading…' : 'Upload'}
        </button>
      </form>

      {loading && <div className="spinner-line">Loading…</div>}
      {!loading && resumes.length === 0 && (
        <div className="empty-state">
          <h3>No resumes yet</h3>
          <p>Upload one above so you can apply to jobs.</p>
        </div>
      )}

      <div className="list-stack">
        {resumes.map((r) => (
          <div className="card job-card" key={r._id}>
            <div>
              <div className="job-title">{r.title}</div>
              <div className="job-meta"><span>{r.fileName}</span></div>
              {!!r.skills?.length && (
                <div className="tag-row">{r.skills.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
              {r.isDefault ? (
                <span className="badge badge-teal">Default</span>
              ) : (
                <button className="btn btn-ghost btn-sm" onClick={() => setDefault(r._id)}>Make default</button>
              )}
              <button className="btn btn-danger btn-sm" onClick={() => remove(r._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
