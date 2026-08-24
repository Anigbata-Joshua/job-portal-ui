import { Link } from 'react-router-dom';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Table from '../../components/ui/Table.jsx';
import { formatDate } from '../../utils/formatters.js';

export default function RecentJobsTable({ jobs = [] }) {
  if (jobs.length === 0) {
    return (
      <EmptyState
        title="No postings yet"
        message="Post your first job from the 'My postings' page."
      />
    );
  }
  return (
    <Table>
      <thead>
        <tr><th>Title</th><th>Status</th><th>Applicants</th><th>Updated</th></tr>
      </thead>
      <tbody>
        {jobs.slice(0, 6).map((j) => (
          <tr key={j._id}>
            <td>
              <Link to={`/jobs/${j._id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                {j.title}
              </Link>
            </td>
            <td><StatusBadge status={j.status} /></td>
            <td>{j.applicationsCount ?? 0}</td>
            <td>{formatDate(j.updatedAt)}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
