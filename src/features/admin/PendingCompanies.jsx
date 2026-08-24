import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listPendingCompanies, verifyCompany } from '../../api/endpoints/admin.js';
import CompanyReviewCard from './CompanyReviewCard.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import { useToast } from '../../components/ui/Toast.jsx';

export default function PendingCompanies() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['admin', 'companies', 'pending'],
    queryFn: listPendingCompanies,
  });

  const verify = useMutation({
    mutationFn: verifyCompany,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'companies', 'pending'] });
      toast.push('Company verified', 'success');
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Verify failed', 'error'),
  });

  return (
    <div>
      <div className="page-eyebrow">Admin</div>
      <h1 style={{ marginBottom: 20 }}>Pending companies</h1>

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
          title="Nothing waiting on review"
          message="New companies will appear here until they're verified."
        />
      )}

      <div className="list-stack">
        {(data || []).map((c) => (
          <CompanyReviewCard
            key={c._id}
            company={c}
            onVerify={() => verify.mutate(c._id)}
            submitting={verify.isPending && verify.variables === c._id}
          />
        ))}
      </div>
    </div>
  );
}
