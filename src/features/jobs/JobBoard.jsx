import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useJobs, jobKeys } from '../../hooks/useApi.js';
import { useQueryClient } from '@tanstack/react-query';
import JobCard from './JobCard.jsx';
import JobFilters from './JobFilters.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { useAuth } from '../../context/AuthContext.jsx';
import * as savedApi from '../../api/endpoints/savedJobs.js';
import { useToast } from '../../components/ui/Toast.jsx';
import { errorMessage } from '../../api/client.js';

function readParams(sp) {
  return {
    search: sp.get('search') || '',
    location: sp.get('location') || '',
    employmentType: sp.get('employmentType') || '',
    workMode: sp.get('workMode') || '',
  };
}

export default function JobBoard() {
  const [sp, setSp] = useSearchParams();
  const [filters, setFilters] = useState(readParams(sp));
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const toast = useToast();
  const [savedIds, setSavedIds] = useState(new Set());

  const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
  const { data: jobs, isLoading } = useJobs(params);

  // Hydrate the saved-jobs set once when the seeker logs in.
  useEffect(() => {
    if (user?.role !== 'job_seeker') return;
    let cancelled = false;
    savedApi.listSaved()
      .then((rows) => {
        if (!cancelled) setSavedIds(new Set(rows.map((r) => r.job?._id).filter(Boolean)));
      })
      .catch(() => { /* non-fatal */ });
    return () => { cancelled = true; };
  }, [user?.role]);

  const onSubmit = (e) => {
    e.preventDefault();
    setSp(Object.fromEntries(Object.entries(filters).filter(([, v]) => v)));
  };

  const toggleSave = async (jobId) => {
    try {
      if (savedIds.has(jobId)) {
        await savedApi.unsaveJob(jobId);
        setSavedIds((s) => { const n = new Set(s); n.delete(jobId); return n; });
        toast.push('Removed from saved', 'info');
      } else {
        await savedApi.saveJob(jobId);
        setSavedIds((s) => new Set(s).add(jobId));
        toast.push('Saved', 'success');
      }
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
    } catch (err) {
      toast.push(errorMessage(err), 'error');
    }
  };

  return (
    <div>
      <div className="page-head">
        <div>
          <div className="page-eyebrow">Job board</div>
          <h1>Open roles</h1>
        </div>
      </div>

      <JobFilters value={filters} onChange={setFilters} onSubmit={onSubmit} />

      {isLoading && (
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
      )}

      {!isLoading && (jobs?.length ?? 0) === 0 && (
        <EmptyState
          title="No open roles match this search"
          message="Try clearing a filter or checking back later."
        />
      )}

      <div className="list-stack">
        {(jobs || []).map((job) => (
          <JobCard
            key={job._id}
            job={job}
            saved={savedIds.has(job._id)}
            onToggleSave={user?.role === 'job_seeker' ? toggleSave : undefined}
          />
        ))}
      </div>
    </div>
  );
}
