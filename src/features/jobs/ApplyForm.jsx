import { useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { listMyResumes } from '../../api/endpoints/resumes.js';
import { applyToJob } from '../../api/endpoints/applications.js';
import { Field, TextArea, Select } from '../../components/ui/Field.jsx';
import Button from '../../components/ui/Button.jsx';
import Banner from '../../components/ui/Banner.jsx';

// Standalone apply form. Caller passes jobId + onClose + onSuccess.
// POST /applications expects { jobId, resumeId, coverLetter }.
export default function ApplyForm({ jobId, onClose, onSuccess }) {
  const [resumes, setResumes] = useState([]);
  const [resumeId, setResumeId] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [loadError, setLoadError] = useState(null);

  const queryClient = useQueryClient();

  useEffect(() => {
    listMyResumes()
      .then((rows) => {
        setResumes(rows);
        const def = rows.find((r) => r.isDefault) || rows[0];
        if (def) setResumeId(def._id);
      })
      .catch((e) => setLoadError(e.response?.data?.message || e.message));
  }, []);

  const mutation = useMutation({
    mutationFn: applyToJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports', 'seeker'] });
      onSuccess?.();
    },
  });

  if (loadError) return <Banner type="error">{loadError}</Banner>;

  if (resumes.length === 0) {
    return (
      <Banner type="info">
        You need a resume on file before applying. Upload one from the Resumes page first.
      </Banner>
    );
  }

  const submit = (e) => {
    e.preventDefault();
    mutation.mutate({ jobId, resumeId, coverLetter });
  };

  return (
    <form onSubmit={submit}>
      {mutation.isError && (
        <Banner type="error">{mutation.error.response?.data?.message || 'Application failed'}</Banner>
      )}
      <Field label="Resume">
        <Select value={resumeId} onChange={(e) => setResumeId(e.target.value)} required>
          {resumes.map((r) => (
            <option key={r._id} value={r._id}>
              {r.title} {r.isDefault ? '(default)' : ''}
            </option>
          ))}
        </Select>
      </Field>
      <Field label="Cover letter (optional)">
        <TextArea
          rows={5}
          value={coverLetter}
          onChange={(e) => setCoverLetter(e.target.value)}
          placeholder="Briefly tell them why you're a fit."
        />
      </Field>
      <Button type="submit" variant="primary" block loading={mutation.isPending}>
        {mutation.isPending ? 'Submitting…' : 'Submit application'}
      </Button>
    </form>
  );
}
