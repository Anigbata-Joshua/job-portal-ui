import { Link } from 'react-router-dom';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import Button from '../../components/ui/Button.jsx';

export default function JobRow({ job, onSetStatus }) {
  return (
    <div className="card job-card">
      <div>
        <div className="job-title">
          <Link to={`/my-jobs/${job._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            {job.title}
          </Link>
        </div>
        <div className="job-meta">
          <span>{job.location}</span>
          <span>{job.applicationsCount ?? 0} applicant{job.applicationsCount === 1 ? '' : 's'}</span>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
        <StatusBadge status={job.status} />
        <div style={{ display: 'flex', gap: 6 }}>
          <Link to={`/applicants/${job._id}`} className="btn btn-ghost btn-sm">Applicants</Link>
          {job.status === 'open' ? (
            <Button variant="ghost" size="sm" onClick={() => onSetStatus('closed')}>Close</Button>
          ) : job.status === 'draft' ? (
            <Button variant="primary" size="sm" onClick={() => onSetStatus('open')}>Publish</Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => onSetStatus('open')}>Reopen</Button>
          )}
        </div>
      </div>
    </div>
  );
}
