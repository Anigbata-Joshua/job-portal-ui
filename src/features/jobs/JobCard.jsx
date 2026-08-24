import { Link } from 'react-router-dom';
import Avatar from '../../components/ui/Avatar.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import { humanize } from '../../utils/formatters.js';

export default function JobCard({ job, actions, onToggleSave, saved }) {
  return (
    <div className="card job-card">
      <div style={{ minWidth: 0, display: 'flex', gap: 14 }}>
        <Avatar name={job.company?.name} src={job.company?.logo} size={42} />
        <div style={{ minWidth: 0 }}>
          <div className="job-title">
            <Link to={`/jobs/${job._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              {job.title}
            </Link>
          </div>
          <div className="job-meta">
            <span>{job.company?.name || 'Company'}</span>
            <span>{job.location}</span>
            <span>{humanize(job.workMode)}</span>
            <span>{humanize(job.employmentType)}</span>
          </div>
          {!!job.skills?.length && (
            <div className="tag-row">
              {job.skills.slice(0, 6).map((s) => <span className="tag" key={s}>{s}</span>)}
            </div>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, flexShrink: 0 }}>
        <StatusBadge status={job.status} />
        {onToggleSave && (
          <button
            className="btn btn-ghost btn-sm"
            onClick={(e) => { e.preventDefault(); onToggleSave(job._id); }}
          >
            {saved ? 'Saved ✓' : 'Save'}
          </button>
        )}
        {actions}
      </div>
    </div>
  );
}
