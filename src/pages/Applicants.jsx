import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api, { errorMessage } from '../api/client.js';
import StatusBadge from '../components/StatusBadge.jsx';
import PipelineStepper from '../components/PipelineStepper.jsx';
import Modal from '../components/Modal.jsx';

const STATUS_OPTIONS = ['applied', 'under_review', 'shortlisted', 'interview', 'offered', 'rejected'];

export default function Applicants() {
  const { jobId } = useParams();
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [banner, setBanner] = useState(null);
  const [scheduling, setScheduling] = useState(null); // application being scheduled
  const [interviewForm, setInterviewForm] = useState({
    scheduledAt: '', duration: 45, mode: 'video', location: '', round: 'screening',
  });
  const [savingInterview, setSavingInterview] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/applications/job/${jobId}`);
      setApps(res.data.applications);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [jobId]);

  const updateStatus = async (id, status) => {
    setBanner(null);
    try {
      await api.patch(`/applications/${id}/status`, { status });
      load();
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  const openSchedule = (app) => {
    setInterviewForm({ scheduledAt: '', duration: 45, mode: 'video', location: '', round: 'screening' });
    setScheduling(app);
  };

  const submitInterview = async (e) => {
    e.preventDefault();
    setSavingInterview(true);
    setBanner(null);
    try {
      await api.post('/interviews', {
        applicationId: scheduling._id,
        scheduledAt: new Date(interviewForm.scheduledAt).toISOString(),
        duration: Number(interviewForm.duration),
        mode: interviewForm.mode,
        location: interviewForm.location,
        round: interviewForm.round,
      });
      setScheduling(null);
      setBanner({ type: 'success', text: 'Interview scheduled.' });
      load();
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    } finally {
      setSavingInterview(false);
    }
  };

  return (
    <div>
      <div className="page-eyebrow">Employer</div>
      <h1 style={{ marginBottom: 20 }}>Applicants</h1>

      {banner && <div className={`banner banner-${banner.type}`}>{banner.text}</div>}
      {error && <div className="banner banner-error">{error}</div>}
      {loading && <div className="spinner-line">Loading…</div>}

      {!loading && apps.length === 0 && (
        <div className="empty-state">
          <h3>No applicants yet</h3>
          <p>Applications for this role will show up here as they come in.</p>
        </div>
      )}

      <div className="list-stack">
        {apps.map((app) => (
          <div className="card" key={app._id}>
            <div className="page-head" style={{ marginBottom: 10 }}>
              <div>
                <h3 style={{ marginBottom: 2 }}>{app.applicant?.name}</h3>
                <div className="job-meta" style={{ marginBottom: 0 }}>
                  <span>{app.applicant?.email}</span>
                </div>
              </div>
              <StatusBadge status={app.status} />
            </div>

            <PipelineStepper status={app.status} />

            {app.coverLetter && (
              <p style={{ fontSize: 13.5, color: 'var(--slate-muted)', marginTop: 12 }}>{app.coverLetter}</p>
            )}

            {app.resume?.fileUrl && (
              <a href={app.resume.fileUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" style={{ marginTop: 8, marginBottom: 8 }}>
                View resume
              </a>
            )}

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
              <select
                value={app.status}
                onChange={(e) => updateStatus(app._id, e.target.value)}
                style={{ border: '1px solid var(--line)', borderRadius: 3, padding: '6px 9px', fontSize: 13 }}
              >
                {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
              </select>
              <button className="btn btn-teal btn-sm" onClick={() => openSchedule(app)}>Schedule interview</button>
            </div>
          </div>
        ))}
      </div>

      {scheduling && (
        <Modal title={`Schedule interview — ${scheduling.applicant?.name}`} onClose={() => setScheduling(null)}>
          <form onSubmit={submitInterview}>
            <div className="field">
              <label>Date & time</label>
              <input
                type="datetime-local"
                required
                value={interviewForm.scheduledAt}
                onChange={(e) => setInterviewForm({ ...interviewForm, scheduledAt: e.target.value })}
              />
            </div>
            <div className="field-row">
              <div className="field">
                <label>Duration (min)</label>
                <input
                  type="number"
                  value={interviewForm.duration}
                  onChange={(e) => setInterviewForm({ ...interviewForm, duration: e.target.value })}
                />
              </div>
              <div className="field">
                <label>Mode</label>
                <select value={interviewForm.mode} onChange={(e) => setInterviewForm({ ...interviewForm, mode: e.target.value })}>
                  <option value="video">Video</option>
                  <option value="phone">Phone</option>
                  <option value="in-person">In-person</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label>Round</label>
              <select value={interviewForm.round} onChange={(e) => setInterviewForm({ ...interviewForm, round: e.target.value })}>
                {['screening', 'technical', 'hr', 'final'].map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="field">
              <label>Location / link</label>
              <input
                required
                placeholder="Meeting link or address"
                value={interviewForm.location}
                onChange={(e) => setInterviewForm({ ...interviewForm, location: e.target.value })}
              />
            </div>
            <button className="btn btn-teal" style={{ width: '100%' }} disabled={savingInterview}>
              {savingInterview ? 'Scheduling…' : 'Schedule interview'}
            </button>
          </form>
        </Modal>
      )}
    </div>
  );
}
