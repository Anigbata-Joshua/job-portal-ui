import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useJobs, jobKeys } from '../../hooks/useApi.js';
import { useQueryClient } from '@tanstack/react-query';
import JobFilters from './JobFilters.jsx';
import JobBoardResults from './JobBoardResults.jsx';
import useSavedJobs from './useSavedJobs.js';
import { useAuth } from '../../context/AuthContext.jsx';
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
  const { savedIds, toggle } = useSavedJobs();
  const queryClient = useQueryClient();
  const toast = useToast();

  const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
  const { data: jobs, isLoading } = useJobs(params);

  const onSubmit = (e) => {
    e.preventDefault();
    setSp(Object.fromEntries(Object.entries(filters).filter(([, v]) => v)));
  };

  const onToggle = async (jobId) => {
    const wasSaved = savedIds.has(jobId);
    try {
      await toggle(jobId);
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
      toast.push(wasSaved ? 'Removed' : 'Saved', wasSaved ? 'info' : 'success');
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

      <JobBoardResults
        jobs={jobs}
        isLoading={isLoading}
        savedIds={savedIds}
        onToggleSave={user?.role === 'job_seeker' ? onToggle : undefined}
      />
    </div>
  );
}
