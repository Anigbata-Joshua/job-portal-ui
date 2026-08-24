import StatusBadge from '../../components/ui/StatusBadge.jsx';
import { timeAgo } from '../../utils/formatters.js';

export default function MyJobApplicantsList({ applicants }) {
  if (!applicants || applicants.length === 0) {
    return (
      <div className="card" style={{ marginTop: 24, color: 'var(--text-muted)' }}>
        No applicants yet.
      </div>
    );
  }
  return (
    <div className="list-stack" style={{ marginTop: 24 }}>
      {applicants.map((a) => (
        <div key={a._id} className="card">
          <div className="page-head" style={{ marginBottom: 0 }}>
            <div>
              <h3 style={{ marginBottom: 2 }}>{a.applicant?.name || 'Applicant'}</h3>
              <div className="job-meta" style={{ marginBottom: 0 }}>
                <span>{a.applicant?.email}</span>
                <span>Applied {timeAgo(a.createdAt)}</span>
              </div>
            </div>
            <StatusBadge status={a.status} />
          </div>
        </div>
      ))}
    </div>
  );
}
