import { useEffect, useState } from 'react';
import api, { errorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

const emptyForm = { name: '', description: '', website: '', industry: '', size: '11-50' };

export default function Company() {
  const { user, updateUser } = useAuth();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [recruiterId, setRecruiterId] = useState('');

  const load = async () => {
    setLoading(true);
    try {
      if (user.companyId) {
        const res = await api.get(`/companies/${user.companyId}`);
        setCompany(res.data.company);
        setForm({
          name: res.data.company.name,
          description: res.data.company.description,
          website: res.data.company.website || '',
          industry: res.data.company.industry,
          size: res.data.company.size,
        });
      }
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [user.companyId]);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setBanner(null);
    try {
      if (company) {
        const res = await api.patch(`/companies/${company._id}`, form);
        setCompany(res.data.company);
        setBanner({ type: 'success', text: 'Company updated.' });
      } else {
        const res = await api.post('/companies', form);
        setCompany(res.data.company);
        updateUser({ role: 'employer', companyId: res.data.company._id });
        setBanner({ type: 'success', text: 'Company created. It now needs admin verification before you can post jobs.' });
      }
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    } finally {
      setSaving(false);
    }
  };

  const addRecruiter = async (e) => {
    e.preventDefault();
    setBanner(null);
    try {
      const res = await api.post(`/companies/${company._id}/recruiters`, { userId: recruiterId });
      setCompany(res.data.company);
      setRecruiterId('');
      setBanner({ type: 'success', text: 'Recruiter added.' });
    } catch (err) {
      setBanner({ type: 'error', text: errorMessage(err) });
    }
  };

  if (loading) return <div className="spinner-line">Loading…</div>;

  return (
    <div>
      <div className="page-eyebrow">Employer</div>
      <h1 style={{ marginBottom: 20 }}>My company</h1>

      {banner && <div className={`banner banner-${banner.type}`}>{banner.text}</div>}

      {company && (
        <div className="banner banner-info" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Verification status</span>
          <span className={`badge ${company.isVerified ? 'badge-teal' : 'badge-amber'}`}>
            {company.isVerified ? 'Verified' : 'Pending review'}
          </span>
        </div>
      )}

      <form className="card" onSubmit={save} style={{ marginBottom: 20 }}>
        <h3 style={{ marginBottom: 14 }}>{company ? 'Company profile' : 'Create your company'}</h3>
        <div className="field">
          <label>Name</label>
          <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="field">
          <label>Description</label>
          <textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <div className="field-row">
          <div className="field">
            <label>Industry</label>
            <input required value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} />
          </div>
          <div className="field">
            <label>Size</label>
            <select value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })}>
              {['1-10', '11-50', '51-200', '201-500', '500+'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
        </div>
        <div className="field">
          <label>Website</label>
          <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://…" />
        </div>
        <button className="btn btn-primary btn-sm" disabled={saving}>
          {saving ? 'Saving…' : company ? 'Save changes' : 'Create company'}
        </button>
      </form>

      {company && (
        <div className="card">
          <h3 style={{ marginBottom: 6 }}>Recruiters</h3>
          <p style={{ color: 'var(--slate-muted)', fontSize: 13 }}>
            Invite an existing user by their account ID to let them post and manage jobs for this company.
          </p>
          <div className="tag-row" style={{ marginBottom: 14 }}>
            {company.recruiters?.length ? company.recruiters.map((r) => (
              <span className="tag" key={r}>{r}</span>
            )) : <span className="field-hint">No recruiters added yet.</span>}
          </div>
          <form onSubmit={addRecruiter} style={{ display: 'flex', gap: 8 }}>
            <input
              placeholder="User ID"
              value={recruiterId}
              onChange={(e) => setRecruiterId(e.target.value)}
              style={{ flex: 1, border: '1px solid var(--line)', borderRadius: 3, padding: '9px 11px' }}
              required
            />
            <button className="btn btn-ghost btn-sm">Add</button>
          </form>
        </div>
      )}
    </div>
  );
}
