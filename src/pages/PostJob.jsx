import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errorMessage } from '../api/client.js';

const initial = {
  title: '', description: '', location: '', workMode: 'remote', employmentType: 'full-time',
  experienceLevel: 'entry', salaryMin: '', salaryMax: '', currency: 'NGN', skills: '', status: 'open',
};

export default function PostJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState(initial);
  const [banner, setBanner] = useState(null);
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setBanner(null);
    try {
      const payload = {
        ...form,
        salaryMin: form.salaryMin ? Number(form.salaryMin) : undefined,
        salaryMax: form.salaryMax ? Number(form.salaryMax) : undefined,
        skills: form.skills ? form.skills.split(',').map((s) => s.trim()).filter(Boolean) : [],
      };
      const res = await api.post('/jobs', payload);
      navigate(`/jobs/${res.data.job._id}`);
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-eyebrow">Employer</div>
      <h1 style={{ marginBottom: 20 }}>Post a job</h1>

      {banner && <div className={`banner banner-${banner.type}`}>{banner.text}</div>}

      <form className="card" onSubmit={submit}>
        <div className="field">
          <label>Title</label>
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="field-row">
          <div className="field">
            <label>Location</label>
            <input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div className="field">
            <label>Work mode</label>
            <select value={form.workMode} onChange={(e) => setForm({ ...form, workMode: e.target.value })}>
              <option value="remote">Remote</option>
              <option value="on-site">On-site</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Employment type</label>
            <select value={form.employmentType} onChange={(e) => setForm({ ...form, employmentType: e.target.value })}>
              {['full-time', 'part-time', 'contract', 'internship', 'temporary'].map((t) => (
                <option key={t} value={t}>{t.replace('-', ' ')}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Experience level</label>
            <select value={form.experienceLevel} onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}>
              {['entry', 'mid', 'senior', 'lead', 'executive'].map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="field-row">
          <div className="field">
            <label>Salary min</label>
            <input type="number" value={form.salaryMin} onChange={(e) => setForm({ ...form, salaryMin: e.target.value })} />
          </div>
          <div className="field">
            <label>Salary max</label>
            <input type="number" value={form.salaryMax} onChange={(e) => setForm({ ...form, salaryMax: e.target.value })} />
          </div>
          <div className="field">
            <label>Currency</label>
            <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}>
              <option value="NGN">NGN</option>
              <option value="USD">USD</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label>Skills (comma separated)</label>
          <input value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} placeholder="Node.js, MongoDB, Express" />
        </div>
        <div className="field">
          <label>Status</label>
          <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="draft">Draft</option>
            <option value="open">Open — visible on the job board</option>
          </select>
        </div>
        <button className="btn btn-teal" disabled={saving}>{saving ? 'Posting…' : 'Post job'}</button>
      </form>
    </div>
  );
}
