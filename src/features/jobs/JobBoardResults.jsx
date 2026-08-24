import JobCard from './JobCard.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';

// Results region: skeleton while loading, empty state with no-results copy,
// then the list. Pulled out so JobBoard.jsx stays under 85 lines.
export default function JobBoardResults({ jobs, isLoading, savedIds, onToggleSave }) {
  if (isLoading) {
    return (
      <div className="list-stack">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card job-card">
            <div style={{ flex: 1 }}>
              <Skeleton height={16} width="40%" />
              <div style={{ height: 8 }} />
              <Skeleton height={12} width="60%" />
            </div>
            <Skeleton height={20} width={60} />
          </div>
        ))}
      </div>
    );
  }

  if (!jobs || jobs.length === 0) {
    return (
      <EmptyState
        title="No open roles match this search"
        message="Try clearing a filter or checking back later."
      />
    );
  }

  return (
    <div className="list-stack">
      {jobs.map((job) => (
        <JobCard
          key={job._id}
          job={job}
          saved={savedIds.has(job._id)}
          onToggleSave={onToggleSave ? () => onToggleSave(job._id) : undefined}
        />
      ))}
    </div>
  );
}
