import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useJob, jobKeys } from '../../hooks/useApi.js';
import { useToast } from '../../components/ui/Toast.jsx';
import Modal from '../../components/ui/Modal.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Banner from '../../components/ui/Banner.jsx';
import Button from '../../components/ui/Button.jsx';
import JobMeta from './JobMeta.jsx';
import JobActionBar from './JobActionBar.jsx';
import SalaryRange from './SalaryRange.jsx';
import JobDetailBody from './JobDetailBody.jsx';
import ApplyForm from './ApplyForm.jsx';
import { errorMessage } from '../../api/client.js';
import * as savedApi from '../../api/endpoints/savedJobs.js';

export default function JobDetail() {
  const { id } = useParams();
  const toast = useToast();
  const queryClient = useQueryClient();
  const [showApply, setShowApply] = useState(false);
  const [saved, setSaved] = useState(false);

  const { data: job, isLoading, isError, error } = useJob(id);

  const saveMutation = useMutation({
    mutationFn: () => saved ? savedApi.unsaveJob(id) : savedApi.saveJob(id),
    onSuccess: () => {
      setSaved((s) => !s);
      toast.push(saved ? 'Removed from saved' : 'Saved', saved ? 'info' : 'success');
      queryClient.invalidateQueries({ queryKey: jobKeys.lists() });
    },
    onError: (err) => toast.push(errorMessage(err), 'error'),
  });

  if (isLoading) return <Skeleton height={400} />;
  if (isError) return <Banner type="error">{errorMessage(error)}</Banner>;
  if (!job) return null;

  return (
    <div>
      <div className="page-eyebrow">Job listing</div>
      <JobMeta job={job} />

      {job.status === 'open' && (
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

      <JobActionBar job={job} saved={saved}
        onToggleSave={() => saveMutation.mutate()}
        saving={saveMutation.isPending} />

      <SalaryRange job={job} />
      <JobDetailBody job={job} />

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
