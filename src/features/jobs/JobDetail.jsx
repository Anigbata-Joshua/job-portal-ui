import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useJob, jobKeys } from '../../hooks/useApi.js';
import { useAuth } from '../../context/AuthContext.jsx';
import * as savedApi from '../../api/endpoints/savedJobs.js';
import { errorMessage } from '../../api/client.js';
import { useToast } from '../../components/ui/Toast.jsx';
import Modal from '../../components/ui/Modal.jsx';
import Banner from '../../components/ui/Banner.jsx';
import Button from '../../components/ui/Button.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import Avatar from '../../components/ui/Avatar.jsx';
import { formatCurrency, humanize } from '../../utils/formatters.js';
import ApplyForm from './ApplyForm.jsx';

export default function JobDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [showApply, setShowApply] = useState(false);
  const [saved, setSaved] = useState(false);

  const { data: job, isLoading, isError, error } = useJob(id);

  const saveMutation = useMutation({
    mutationFn: () =>
      saved ? savedApi.unsaveJob(id) : savedApi.saveJob(id),
    onSuccess: () => {
      setSaved((s) => !s);
      toast.push(saved ? 'Removed from saved' : 'Saved', saved ? 'info' : 'success');
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
    },
    onError: (err) => toast.push(errorMessage(err), 'error'),
  });

  if (isLoading) return <Skeleton height={400} />;
  if (isError)    return <Banner type="error">{errorMessage(error)}</Banner>;
  if (!job)       return null;

  const salary =
    job.salaryMin || job.salaryMax
      ? `${job.currency || 'NGN'} ${formatCurrency(job.salaryMin, job.currency).replace(/[^\d.,]/g, '')} – ${formatCurrency(job.salaryMax, job.currency).replace(/[^\d.,]/g, '')}`
      : null;

  return (
    <div>
      <div className="page-eyebrow">Job listing</div>
      <div className="page-head">
        <div style={{ display: 'flex', gap: 14, alignItems: 'center', minWidth: 0 }}>
          <Avatar name={job.company?.name} src={job.company?.logo} size={56} />
          <div style={{ minWidth: 0 }}>
            <h1 style={{ marginBottom: 4 }}>{job.title}</h1>
            <div className="job-meta" style={{ marginBottom: 0 }}>
              <span>{job.company?.name}</span>
              <span>{job.location}</span>
              <span>{humanize(job.workMode)}</span>
              <span>{humanize(job.employmentType)}</span>
              <span>{humanize(job.experienceLevel)}</span>
            </div>
          </div>
        </div>
        <StatusBadge status={job.status} />
      </div>

      {user?.role === 'job_seeker' && job.status === 'open' && (
        <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
          <Button variant="primary" onClick={() => setShowApply(true)}>Apply now</Button>
          <Button
            variant="ghost"
            onClick={() => saveMutation.mutate()}
            loading={saveMutation.isPending}
          >
            {saved ? 'Saved ✓' : 'Save job'}
          </Button>
        </div>
      )}

      {user && user.role !== 'job_seeker' && (
        <Banner type="info">
          You're signed in as a {humanize(user.role)} — apply is available to job seekers.
        </Banner>
      )}

      {!user && (
        <Banner type="info">
          Want to apply? <a href="/auth" onClick={(e) => { e.preventDefault(); navigate('/auth'); }}>Sign in</a> or create a job-seeker account.
        </Banner>
      )}

      {salary && (
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>
          {salary}
        </p>
      )}

      <div className="card" style={{ marginBottom: 16 }}>
        <h3>Description</h3>
        <p>{job.description}</p>
      </div>

      {!!job.requirements?.length && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Requirements</h3>
          <ul>{job.requirements.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </div>
      )}

      {!!job.responsibilities?.length && (
        <div className="card" style={{ marginBottom: 16 }}>
          <h3>Responsibilities</h3>
          <ul>{job.responsibilities.map((r, i) => <li key={i}>{r}</li>)}</ul>
        </div>
      )}

      {!!job.skills?.length && (
        <div className="tag-row">
          {job.skills.map((s) => <span className="tag" key={s}>{s}</span>)}
        </div>
      )}

      {showApply && (
        <Modal title={`Apply to ${job.title}`} onClose={() => setShowApply(false)}>
          <ApplyForm
            jobId={job._id}
            onClose={() => setShowApply(false)}
            onSuccess={() => {
              setShowApply(false);
              toast.push('Application submitted', 'success');
            }}
          />
        </Modal>
      )}
    </div>
  );
}
