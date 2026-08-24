import { useState } from 'react';
import { Field, TextInput } from '../../components/ui/Field.jsx';
import Button from '../../components/ui/Button.jsx';

export default function RecruiterInvite({ recruiters = [], onAdd, submitting }) {
  const [userId, setUserId] = useState('');
  const submit = (e) => {
    e.preventDefault();
    if (!userId) return;
    onAdd(userId);
    setUserId('');
  };
  return (
    <div className="card">
      <h3 style={{ marginBottom: 6 }}>Recruiters</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: 13, marginBottom: 12 }}>
        Invite an existing user by their account ID so they can post and manage jobs for this company.
      </p>
      {recruiters.length > 0 && (
        <div className="tag-row" style={{ marginBottom: 14 }}>
          {recruiters.map((r) => <span className="tag" key={r}>{r}</span>)}
        </div>
      )}
      <form onSubmit={submit} style={{ display: 'flex', gap: 8 }}>
        <TextInput
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />
        <Button type="submit" variant="dark" size="sm" loading={submitting}>Add</Button>
      </form>
    </div>
  );
}
