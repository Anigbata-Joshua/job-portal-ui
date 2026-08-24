import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getMyApplications, withdrawApplication } from '../../api/endpoints/applications.js';
import ApplicationRow from './ApplicationRow.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import { useToast } from '../../components/ui/Toast.jsx';

const TERMINAL = ['withdrawn', 'rejected', 'offered'];

export default function MyApplications() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['applications', 'mine'],
    queryFn: getMyApplications,
  });

  const withdraw = useMutation({
    mutationFn: withdrawApplication,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications', 'mine'] });
      queryClient.invalidateQueries({ queryKey: ['reports', 'seeker'] });
      toast.push('Application withdrawn', 'success');
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Withdraw failed', 'error'),
  });

  return (
    <div>
      <div className="page-eyebrow">Application tracker</div>
      <h1 style={{ marginBottom: 20 }}>My applications</h1>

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
          title="No applications yet"
          message="Once you apply to a role, its progress shows up here."
        />
      )}

      <div className="list-stack">
        {(data || []).map((app) => (
          <ApplicationRow
            key={app._id}
            app={app}
            canWithdraw={!TERMINAL.includes(app.status)}
            onWithdraw={() => withdraw.mutate(app._id)}
          />
        ))}
      </div>
    </div>
  );
}
