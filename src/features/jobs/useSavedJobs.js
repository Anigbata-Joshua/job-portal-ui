import { useEffect, useState } from 'react';
import { listSaved, saveJob, unsaveJob } from '../../api/endpoints/savedJobs.js';
import { useAuth } from '../../context/AuthContext.jsx';

// Hook that owns the saved-jobs set on the client. Returns:
//   savedIds  — Set of saved job IDs
//   toggle    — async (jobId) => toggles
// Extracted so JobBoard stays under the 85-line budget.
export default function useSavedJobs() {
  const { user } = useAuth();
  const [savedIds, setSavedIds] = useState(new Set());

  useEffect(() => {
    if (user?.role !== 'job_seeker') return;
    let cancelled = false;
    listSaved()
      .then((rows) => {
        if (!cancelled) {
          setSavedIds(new Set(rows.map((r) => r.job?._id).filter(Boolean)));
        }
      })
      .catch(() => { /* non-fatal — board works without saved indicators */ });
    return () => { cancelled = true; };
  }, [user?.role]);

  const toggle = async (jobId) => {
    if (savedIds.has(jobId)) {
      await unsaveJob(jobId);
      setSavedIds((s) => { const n = new Set(s); n.delete(jobId); return n; });
    } else {
      await saveJob(jobId);
      setSavedIds((s) => new Set(s).add(jobId));
    }
  };

  return { savedIds, toggle };
}
