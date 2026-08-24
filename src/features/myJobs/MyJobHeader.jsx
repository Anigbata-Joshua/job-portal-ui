import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import StatusBadge from '../../components/ui/StatusBadge.jsx';

export default function MyJobHeader({ job }) {
  return (
    <div className="page-head">
      <div>
        <Link to="/my-jobs" className="topbar-menu-item" style={{ padding: '4px 0', width: 'auto' }}>
          <ArrowLeft size={14} /> Back to postings
        </Link>
        <div className="page-eyebrow">Job posting</div>
        <h1 style={{ marginBottom: 6 }}>{job.title}</h1>
        <div className="job-meta" style={{ marginBottom: 0 }}>
          <span>{job.location}</span>
          <span>{job.employmentType}</span>
          <span>{job.workMode}</span>
          <StatusBadge status={job.status} />
        </div>
      </div>
    </div>
  );
}
