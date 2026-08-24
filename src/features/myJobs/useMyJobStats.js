import { useQuery } from '@tanstack/react-query';
import { getApplicantsForJob } from '../../api/endpoints/applications.js';

// Hook that loads the applicants for a given job and derives count tiles
// for the employer single-job view (applied / scheduled / offered / rejected).
// Single query → four derived numbers. No new backend endpoint needed.
export default function useMyJobStats(jobId) {
  return useQuery({
    queryKey: ['applications', 'job', jobId, 'stats'],
    queryFn: () => getApplicantsForJob(jobId),
    enabled: !!jobId,
    staleTime: 30_000,
    select: (apps) => {
      const counts = {
        applied: 0,
        // Group everything that maps to "scheduled for an interview" under one tile.
        scheduled: 0,
        offered: 0,
        rejected: 0,
      };
      (apps || []).forEach((a) => {
        if (a.status === 'applied' || a.status === 'under_review' || a.status === 'shortlisted') {
          counts.applied += 1;
        } else if (a.status === 'interview') {
          counts.scheduled += 1;
        } else if (a.status === 'offered') {
          counts.offered += 1;
        } else if (a.status === 'rejected') {
          counts.rejected += 1;
        }
      });
      return counts;
    },
  });
}
