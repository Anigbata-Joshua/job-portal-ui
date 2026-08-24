import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { createJob } from '../../api/endpoints/jobs.js';
import SalaryFields from './SalaryFields.jsx';
import JobDetailsFields from './JobDetailsFields.jsx';
import Banner from '../../components/ui/Banner.jsx';
import Button from '../../components/ui/Button.jsx';
import { Field, TextInput, TextArea, Select } from '../../components/ui/Field.jsx';
import { useToast } from '../../components/ui/Toast.jsx';

const initial = {
  title: '', description: '', location: '',
  workMode: 'remote', employmentType: 'full-time', experienceLevel: 'entry',
  salaryMin: '', salaryMax: '', currency: 'NGN', skills: '', status: 'open',
};

export default function PostJobForm() {
  const [form, setForm] = useState(initial);
  const navigate = useNavigate();
  const toast = useToast();

  const mutation = useMutation({
    mutationFn: createJob,
    onSuccess: (job) => {
      toast.push('Job posted', 'success');
      navigate(`/jobs/${job._id}`);
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Could not post job', 'error'),
  });

  const submit = (e) => {
    e.preventDefault();
    mutation.mutate({
      ...form,
      salaryMin: form.salaryMin ? Number(form.salaryMin) : undefined,
      salaryMax: form.salaryMax ? Number(form.salaryMax) : undefined,
      skills: form.skills ? form.skills.split(',').map((s) => s.trim()).filter(Boolean) : [],
    });
  };

  return (
    <div>
      <div className="page-eyebrow">Employer</div>
      <h1 style={{ marginBottom: 20 }}>Post a job</h1>

      {mutation.isError && (
        <Banner type="error">{mutation.error.response?.data?.message || 'Could not post job'}</Banner>
      )}

      <form className="card" onSubmit={submit}>
        <Field label="Title">
          <TextInput
            required value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
        </Field>
        <Field label="Description">
          <TextArea
            required value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </Field>
        <Field label="Location">
          <TextInput
            required value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </Field>
        <JobDetailsFields form={form} onChange={setForm} />
        <SalaryFields form={form} onChange={setForm} />
        <Field label="Skills (comma separated)">
          <TextInput
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            placeholder="Node.js, MongoDB, Express"
          />
        </Field>
        <Field label="Status">
          <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
            <option value="draft">Draft — hidden from the public board</option>
            <option value="open">Open — visible on the job board</option>
          </Select>
        </Field>
        <Button type="submit" variant="primary" loading={mutation.isPending}>
          {mutation.isPending ? 'Posting…' : 'Post job'}
        </Button>
      </form>
    </div>
  );
}
