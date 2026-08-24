import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scheduleInterview } from '../../api/endpoints/interviews.js';
import { useToast } from '../../components/ui/Toast.jsx';

// Mutation hook for scheduling an interview. Centralized so
// InterviewScheduleModal can stay under 85 lines and so every caller
// invalidates the same set of cached queries.
export default function useInterviewMutation({ application, onScheduled }) {
  const toast = useToast();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body) => scheduleInterview({
      applicationId: application._id,
      interviewers: [],
      ...body,
    }),
    onSuccess: () => {
      toast.push('Interview scheduled', 'success');
      queryClient.invalidateQueries({ queryKey: ['reports', 'employer'] });
      queryClient.invalidateQueries({ queryKey: ['applicants', application.job?._id] });
      onScheduled?.();
    },
    onError: (err) =>
      toast.push(err.response?.data?.message || 'Failed to schedule', 'error'),
  });
}
