import Button from '../../components/ui/Button.jsx';

export default function ResumeCard({ resume, onSetDefault, onDelete }) {
  return (
    <div className="card job-card">
      <div>
        <div className="job-title">{resume.title}</div>
        <div className="job-meta">
          <span>{resume.fileName || 'Resume file'}</span>
        </div>
        {!!resume.skills?.length && (
          <div className="tag-row">
            {resume.skills.map((s) => <span className="tag" key={s}>{s}</span>)}
          </div>
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
        {resume.isDefault ? (
          <span className="badge badge-teal">Default</span>
        ) : (
          <Button variant="ghost" size="sm" onClick={onSetDefault}>Make default</Button>
        )}
        <Button variant="danger" size="sm" onClick={onDelete}>Delete</Button>
      </div>
    </div>
  );
}
