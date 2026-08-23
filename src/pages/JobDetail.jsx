import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api, { errorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import Modal from '../components/Modal.jsx';

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [error, setError] = useState('');
  const [banner, setBanner] = useState(null);

  const [showApply, setShowApply] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [resumeId, setResumeId] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);
  const [saved, setSaved] = useState(false);

  const load = async () => {
    try {
      const res = await api.get(`/jobs/${id}`);
      setJob(res.data.job);
    } catch (err) {
      setError(errorMessage(err));
    }
  };

  useEffect(() => { load(); }, [id]);

  const openApply = async () => {
    setBanner(null);
    try {
      const res = await api.get('/resumes/my');
      setResumes(res.data.resumes);
      setResumeId(res.data.resumes[0]?._id || '');
      setShowApply(true);
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  const submitApplication = async (e) => {
    e.preventDefault();
    setApplying(true);
    try {
      await api.post('/applications', { jobId: id, resumeId, coverLetter });
      setShowApply(false);
      setBanner({ type: 'success', text: 'Application submitted.' });
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    } finally {
      setApplying(false);
    }
  };

  const toggleSave = async () => {
    try {
      if (saved) {
        await api.delete(`/saved-jobs/${id}`);
        setSaved(false);
      } else {
        await api.post('/saved-jobs', { jobId: id });
        setSaved(true);
      }
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  if (error) return <div className="banner banner-error">{error}</div>;
  if (!job) return <div className="spinner-line">Loading…</div>;

  return (
    <div>
      <div className="page-eyebrow">Job listing</div>
      <div className="page-head">
        <div>
          <h1>{job.title}</h1>
          <div className="job-meta" style={{ marginTop: 6 }}>
            <span>{job.company?.name}</span>
            <span>{job.location}</span>
            <span>{job.workMode}</span>
            <span>{job.employmentType?.replace('-', ' ')}</span>
            <span>{job.experienceLevel} level</span>
          </div>
        </div>
        <StatusBadge status={job.status} />
      </div>

      {banner && <div className={`banner banner-${banner.type}`}>{banner.text}</div>}

      {user?.role === 'job_seeker' && job.status === 'open' && (
        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <button className="btn btn-teal" onClick={openApply}>Apply now</button>
          <button className="btn btn-ghost" onClick={toggleSave}>
            {saved ? 'Saved ✓' : 'Save job'}
          </button>
        </div>
      )}

      {(job.salaryMin || job.salaryMax) && (
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--slate-muted)' }}>
          {job.currency} {job.salaryMin?.toLocaleString()} – {job.salaryMax?.toLocaleString()}
        </p>
      )}

      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Description</h3>
        <p>{job.description}</p>
      </div>

      {!!job.requirements?.length && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Requirements</h3>
          <ul>{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </div>
      )}

      {!!job.skills?.length && (
        <div className="tag-row">{job.skills.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
      )}

      {showApply && (
        <Modal title={`Apply to ${job.title}`} onClose={() => setShowApply(false)}>
          {resumes.length === 0 ? (
            <div className="banner banner-info">
              You need a resume on file before applying. Upload one from the Resumes page first.
            </div>
          ) : (
            <form onSubmit={submitApplication}>
              <div className="field">
                <label>Resume</label>
                <select value={resumeId} onChange={(e) => setResumeId(e.target.value)} required>
                  {resumes.map((r) => (
                    <option key={r._id} value={r._id}>
                      {r.title} {r.isDefault ? '(default)' : ''}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label>Cover letter (optional)</label>
                <textarea value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} />
              </div>
              <button className="btn btn-teal" style={{ width: '100%' }} disabled={applying}>
                {applying ? 'Submitting…' : 'Submit application'}
              </button>
            </form>
          )}
        </Modal>
      )}
    </div>
  );
}
