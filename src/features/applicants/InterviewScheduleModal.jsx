import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { scheduleInterview } from '../../api/endpoints/interviews.js';
import Modal from '../../components/ui/Modal.jsx';
import { Field, TextInput, Select } from '../../components/ui/Field.jsx';
import Button from '../../components/ui/Button.jsx';
import Banner from '../../components/ui/Banner.jsx';
import { useToast } from '../../components/ui/Toast.jsx';

const empty = {
  scheduledAt: '', duration: 45, mode: 'video', round: 'screening', location: '',
};

export default function InterviewScheduleModal({ application, onClose, onScheduled }) {
  const [form, setForm] = useState(empty);
  const toast = useToast();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () =>
      scheduleInterview({
        applicationId: application._id,
        scheduledAt: new Date(form.scheduledAt).toISOString(),
        duration: Number(form.duration),
        mode: form.mode,
        round: form.round,
        location: form.location,
        interviewers: [],
      }),
    onSuccess: () => {
      toast.push('Interview scheduled', 'success');
      queryClient.invalidateQueries({ queryKey: ['reports', 'employer'] });
      queryClient.invalidateQueries({ queryKey: ['applicants', application.job?._id] });
      onScheduled?.();
    },
    onError: (err) =>
      toast.push(err.response?.data?.message || 'Failed to schedule', 'error'),
  });

  const submit = (e) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <Modal title={`Schedule interview — ${application.applicant?.name}`} onClose={onClose}>
      <form onSubmit={submit}>
        {mutation.isError && (
          <Banner type="error">
            {mutation.error.response?.data?.message || 'Failed to schedule'}
          </Banner>
        )}
        <Field label="Date & time">
          <TextInput
            type="datetime-local"
            value={form.scheduledAt}
            onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
            required
          />
        </Field>
        <div className="field-row">
          <Field label="Duration (min)">
            <TextInput
              type="number"
              min="5"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
            />
          </Field>
          <Field label="Mode">
            <Select value={form.mode} onChange={(e) => setForm({ ...form, mode: e.target.value })}>
              <option value="video">Video</option>
              <option value="phone">Phone</option>
              <option value="in-person">In-person</option>
            </Select>
          </Field>
        </div>
        <Field label="Round">
          <Select value={form.round} onChange={(e) => setForm({ ...form, round: e.target.value })}>
            <option value="screening">Screening</option>
            <option value="technical">Technical</option>
            <option value="hr">HR</option>
            <option value="final">Final</option>
          </Select>
        </Field>
        <Field label="Location / link">
          <TextInput
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            placeholder="Meeting link or address"
            required
          />
        </Field>
        <Button type="submit" variant="primary" block loading={mutation.isPending}>
          {mutation.isPending ? 'Scheduling…' : 'Schedule interview'}
        </Button>
      </form>
    </Modal>
  );
}
