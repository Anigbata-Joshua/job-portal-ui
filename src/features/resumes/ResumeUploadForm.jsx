import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { uploadResume } from '../../api/endpoints/resumes.js';
import { Field, TextInput } from '../../components/ui/Field.jsx';
import Button from '../../components/ui/Button.jsx';
import Banner from '../../components/ui/Banner.jsx';
import { useToast } from '../../components/ui/Toast.jsx';

// POST /resumes is multipart/form-data: resume (file) + title + summary + skills + isDefault.
// We let axios set Content-Type automatically so the boundary is preserved.
export default function ResumeUploadForm({ onUploaded }) {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState(null);
  const toast = useToast();

  const mutation = useMutation({
    mutationFn: (formData) => uploadResume(formData),
    onSuccess: () => {
      toast.push('Resume uploaded', 'success');
      setTitle('');
      setFile(null);
      onUploaded?.();
    },
    onError: (err) => {
      // Surface the server's actual message — generic "Upload failed" hides
      // the real cause (validation, missing field, file too large, etc.).
      const msg = err.response?.data?.message || err.message || 'Upload failed';
      toast.push(msg, 'error');
    },
  });

  const submit = (e) => {
    e.preventDefault();
    if (!file) return;
    const fd = new FormData();
    fd.append('resume', file);
    fd.append('title', title);
    mutation.mutate(fd);
  };

  return (
    <form className="card" onSubmit={submit}>
      <h3 style={{ marginBottom: 14 }}>Upload a resume</h3>
      {mutation.isError && (
        <Banner type="error">
          {mutation.error.response?.data?.message || 'Upload failed'}
        </Banner>
      )}
      <Field label="Title">
        <TextInput
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Backend Developer Resume"
          required
        />
      </Field>
      <Field label="File (PDF or Word, up to 5MB)">
        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files?.[0])}
          required
          style={{
            width: '100%',
            border: '1px solid var(--line)',
            borderRadius: 8,
            padding: '9px 11px',
            background: 'white',
          }}
        />
      </Field>
      <Button type="submit" variant="primary" size="sm" loading={mutation.isPending}>
        {mutation.isPending ? 'Uploading…' : 'Upload'}
      </Button>
    </form>
  );
}
