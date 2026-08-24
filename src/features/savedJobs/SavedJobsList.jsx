import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listSaved, unsaveJob } from '../../api/endpoints/savedJobs.js';
import { jobKeys } from '../../hooks/useApi.js';
import JobCard from '../jobs/JobCard.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Button from '../../components/ui/Button.jsx';
import { useToast } from '../../components/ui/Toast.jsx';

export default function SavedJobsList() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['saved-jobs'],
    queryFn: listSaved,
  });

  const remove = useMutation({
    mutationFn: unsaveJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-jobs'] });
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
      toast.push('Removed', 'info');
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Failed', 'error'),
  });

  return (
    <div>
      <div className="page-eyebrow">Bookmarks</div>
      <h1 style={{ marginBottom: 20 }}>Saved jobs</h1>

      {isLoading && (
        <div className="list-stack">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="card">
              <Skeleton height={16} width="40%" />
              <div style={{ height: 8 }} />
              <Skeleton height={12} width="60%" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && (data?.length ?? 0) === 0 && (
        <EmptyState
          title="Nothing saved yet"
          message="Save a job from its listing page to find it here later."
        />
      )}

      <div className="list-stack">
        {(data || []).map((row) => (
          <JobCard
            key={row._id}
            job={row.job}
            actions={
              <Button variant="ghost" size="sm" onClick={() => remove.mutate(row.job._id)}>
                Remove
              </Button>
            }
          />
        ))}
      </div>
    </div>
  );
}
