import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMyJobs, updateJob } from '../../api/endpoints/jobs.js';
import { useAuth } from '../../context/AuthContext.jsx';
import JobRow from './JobRow.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Button from '../../components/ui/Button.jsx';

// /jobs/my is the employer-only listing of their own company's jobs (all statuses).
export default function MyJobsList() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data: jobs, isLoading } = useQuery({
    queryKey: ['jobs', 'my'],
    queryFn: getMyJobs,
    enabled: !!user?.companyId,
  });

  const setStatus = useMutation({
    mutationFn: ({ id, status }) => updateJob(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs', 'my'] });
      queryClient.invalidateQueries({ queryKey: ['jobs', 'list'] });
    },
  });

  if (!user?.companyId) {
    return (
      <EmptyState
        title="No company yet"
        message="Create your company first from the 'My company' page, then come back here to post jobs."
        action={<Link to="/company" className="btn btn-primary btn-sm">Create company</Link>}
      />
    );
  }

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Employer</div>
          <h1>My postings</h1>
        </div>
        <Link to="/post-job" className="btn btn-primary btn-sm">Post a job</Link>
      </div>

      {isLoading && (
        <div className="list-stack">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card">
              <Skeleton height={16} width="40%" />
              <div style={{ height: 8 }} />
              <Skeleton height={12} width="60%" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && (jobs?.length ?? 0) === 0 && (
        <EmptyState
          title="No postings yet"
          message="Post your first job to start receiving applications."
          action={<Link to="/post-job" className="btn btn-primary btn-sm">Post a job</Link>}
        />
      )}

      <div className="list-stack">
        {(jobs || []).map((job) => (
          <JobRow
            key={job._id}
            job={job}
            onSetStatus={(status) => setStatus.mutate({ id: job._id, status })}
          />
        ))}
      </div>
    </div>
  );
}
