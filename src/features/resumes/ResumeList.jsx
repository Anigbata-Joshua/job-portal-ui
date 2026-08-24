import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listMyResumes, setDefaultResume, deleteResume } from '../../api/endpoints/resumes.js';
import ResumeCard from './ResumeCard.jsx';
import ResumeUploadForm from './ResumeUploadForm.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';

export default function ResumeList() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ['resumes'],
    queryFn: listMyResumes,
  });

  const setDefault = useMutation({
    mutationFn: setDefaultResume,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resumes'] }),
  });

  const remove = useMutation({
    mutationFn: deleteResume,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['resumes'] }),
  });

  return (
    <div>
      <div className="page-eyebrow">Documents</div>
      <h1 style={{ marginBottom: 20 }}>Resumes</h1>

      <div style={{ marginBottom: 20 }}>
        <ResumeUploadForm onUploaded={() => queryClient.invalidateQueries({ queryKey: ['resumes'] })} />
      </div>

      {isLoading && (
        <div className="list-stack">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="card">
              <Skeleton height={16} width="40%" />
              <div style={{ height: 8 }} />
              <Skeleton height={12} width="60%" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && (data?.length ?? 0) === 0 && (
        <EmptyState
          title="No resumes yet"
          message="Upload one above so you can apply to jobs."
        />
      )}

      <div className="list-stack">
        {(data || []).map((r) => (
          <ResumeCard
            key={r._id}
            resume={r}
            onSetDefault={() => setDefault.mutate(r._id)}
            onDelete={() => remove.mutate(r._id)}
          />
        ))}
      </div>
    </div>
  );
}
