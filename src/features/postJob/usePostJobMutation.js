import { useMutation } from '@tanstack/react-query';
import { createJob } from '../../api/endpoints/jobs.js';
import { useToast } from '../../components/ui/Toast.jsx';
import { useQueryClient } from '@tanstack/react-query';

// Mutation hook for posting a new job. Centralized so PostJobForm stays thin.
export default function usePostJobMutation({ onPosted }) {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createJob,
    onSuccess: (job) => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] });
      toast.push('Job posted', 'success');
      onPosted?.(job);
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Could not post job', 'error'),
  });
}
