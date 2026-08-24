import { useMutation } from '@tanstack/react-query';
import { setApplicationStatus } from '../../api/endpoints/applications.js';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import PipelineStepper from '../../components/PipelineStepper.jsx';
import { Select } from '../../components/ui/Field.jsx';
import Button from '../../components/ui/Button.jsx';
import { useToast } from '../../components/ui/Toast.jsx';
import { errorMessage } from '../../api/client.js';

const STATUS_OPTIONS = [
  'applied', 'under_review', 'shortlisted', 'interview', 'offered', 'rejected',
];

export default function ApplicantRow({ app, onSchedule, onChanged }) {
  const toast = useToast();
  const mutation = useMutation({
    mutationFn: ({ status }) => setApplicationStatus(app._id, status),
    onSuccess: () => { toast.push('Status updated', 'success'); onChanged?.(); },
    onError: (err) => toast.push(errorMessage(err), 'error'),
  });

  return (
    <div className="card">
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
        <p style={{ fontSize: 13.5, color: 'var(--text-muted)', marginTop: 12 }}>{app.coverLetter}</p>
      )}

      {app.resume?.fileUrl && (
        <a
          href={app.resume.fileUrl}
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost btn-sm"
          style={{ marginTop: 8, marginBottom: 8 }}
        >
          View resume
        </a>
      )}

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 10 }}>
        <Select
          value={app.status}
          onChange={(e) => mutation.mutate({ status: e.target.value })}
          style={{
            border: '1px solid var(--line)',
            borderRadius: 8,
            padding: '7px 10px',
            fontSize: 13,
            background: 'white',
          }}
        >
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>
          ))}
        </Select>
        <Button variant="primary" size="sm" onClick={onSchedule}>Schedule interview</Button>
      </div>
    </div>
  );
}
