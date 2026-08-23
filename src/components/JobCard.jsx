import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';

export default function JobCard({ job, actions }) {
  return (
    <div className="card job-card">
      <div style={{ minWidth: 0 }}>
        <div className="job-title">
          <Link to={`/jobs/${job._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            {job.title}
          </Link>
        </div>
        <div className="job-meta">
          <span>{job.company?.name || 'Company'}</span>
          <span>{job.location}</span>
          <span>{job.workMode}</span>
          <span>{job.employmentType?.replace('-', ' ')}</span>
        </div>
        {!!job.skills?.length && (
          <div className="tag-row">
            {job.skills.slice(0, 6).map((s) => (
              <span className="tag" key={s}>{s}</span>
            ))}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
        <StatusBadge status={job.status} />
        {actions}
      </div>
    </div>
  );
}
