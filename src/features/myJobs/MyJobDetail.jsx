import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useJob } from '../../hooks/useApi.js';
import { getApplicantsForJob } from '../../api/endpoints/applications.js';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Banner from '../../components/ui/Banner.jsx';
import Button from '../../components/ui/Button.jsx';
import { errorMessage } from '../../api/client.js';
import MyJobHeader from './MyJobHeader.jsx';
import MyJobStatsTiles from './MyJobStatsTiles.jsx';
import MyJobApplicantsList from './MyJobApplicantsList.jsx';
import useMyJobStats from './useMyJobStats.js';

export default function MyJobDetail() {
  const { jobId } = useParams();

  const { data: job, isLoading: jobLoading, isError: jobError, error: jobErr } = useJob(jobId);
  const { data: applicants, isLoading: appsLoading } = useQuery({
    queryKey: ['applications', 'job', jobId],
    queryFn: () => getApplicantsForJob(jobId),
    enabled: !!jobId,
  });
  const { counts } = useMyJobStats(jobId);

  if (jobLoading || appsLoading) return <Skeleton height={400} />;
  if (jobError) return <Banner type="error">{errorMessage(jobErr)}</Banner>;
  if (!job) return null;

  return (
    <div>
      <MyJobHeader job={job} />

      <MyJobStatsTiles counts={counts || { applied: 0, scheduled: 0, offered: 0, rejected: 0 }} />

      <div style={{ marginTop: 24, display: 'flex', gap: 10 }}>
        <Link to={`/applicants/${jobId}`} className="btn btn-primary btn-sm">View applicants</Link>
        <Link to={`/jobs/${jobId}`} className="btn btn-ghost btn-sm">Preview public page</Link>
      </div>

      <h2 style={{ marginTop: 32, marginBottom: 4 }}>Recent applicants</h2>
      <MyJobApplicantsList applicants={(applicants || []).slice(0, 5)} />
    </div>
  );
}
