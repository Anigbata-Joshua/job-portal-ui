import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getApplicantsForJob } from '../../api/endpoints/applications.js';
import ApplicantRow from './ApplicantRow.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Banner from '../../components/ui/Banner.jsx';
import { useState } from 'react';
import InterviewScheduleModal from './InterviewScheduleModal.jsx';

// Lists every applicant for one job. Status updates and interview scheduling
// are owned by their own sub-components so this file stays under 85 lines.
export default function ApplicantList() {
  const { jobId } = useParams();
  const [scheduling, setScheduling] = useState(null);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['applicants', jobId],
    queryFn: () => getApplicantsForJob(jobId),
    enabled: !!jobId,
  });

  return (
    <div>
      <div className="page-eyebrow">Employer</div>
      <h1 style={{ marginBottom: 20 }}>Applicants</h1>

      {isError && <Banner type="error">{error.response?.data?.message || 'Failed to load applicants'}</Banner>}

      {isLoading && (
        <div className="list-stack">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card">
              <Skeleton height={16} width="40%" />
              <div style={{ height: 8 }} />
              <Skeleton height={12} width="70%" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && (data?.length ?? 0) === 0 && (
        <EmptyState
          title="No applicants yet"
          message="Applications for this role will show up here as they come in."
        />
      )}

      <div className="list-stack">
        {(data || []).map((app) => (
          <ApplicantRow
            key={app._id}
            app={app}
            onSchedule={() => setScheduling(app)}
            onChanged={refetch}
          />
        ))}
      </div>

      {scheduling && (
        <InterviewScheduleModal
          application={scheduling}
          onClose={() => setScheduling(null)}
          onScheduled={() => { setScheduling(null); refetch(); }}
        />
      )}
    </div>
  );
}
