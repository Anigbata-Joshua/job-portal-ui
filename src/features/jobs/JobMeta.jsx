import Avatar from '../../components/ui/Avatar.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import { humanize } from '../../utils/formatters.js';

// Job-header block: avatar + title + meta line + status badge.
// Extracted so JobDetail can stay under the 85-line budget.
export default function JobMeta({ job }) {
  return (
    <div className="page-head">
      <div style={{ display: 'flex', gap: 14, alignItems: 'center', minWidth: 0 }}>
        <Avatar name={job.company?.name} src={job.company?.logo} size={56} />
        <div style={{ minWidth: 0 }}>
          <h1 style={{ marginBottom: 4 }}>{job.title}</h1>
          <div className="job-meta" style={{ marginBottom: 0 }}>
            <span>{job.company?.name}</span>
            <span>{job.location}</span>
            <span>{humanize(job.workMode)}</span>
            <span>{humanize(job.employmentType)}</span>
            <span>{humanize(job.experienceLevel)}</span>
          </div>
        </div>
      </div>
      <StatusBadge status={job.status} />
    </div>
  );
}
