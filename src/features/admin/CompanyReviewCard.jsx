import Button from '../../components/ui/Button.jsx';
import Avatar from '../../components/ui/Avatar.jsx';

export default function CompanyReviewCard({ company, onVerify, submitting }) {
  return (
    <div className="card job-card">
      <div style={{ display: 'flex', gap: 14, minWidth: 0 }}>
        <Avatar name={company.name} src={company.logo} size={48} />
        <div style={{ minWidth: 0 }}>
          <div className="job-title">{company.name}</div>
          <div className="job-meta">
            <span>{company.industry}</span>
            <span>{company.size}</span>
            <span>{company.createdBy?.email}</span>
          </div>
          <p style={{ marginTop: 6, marginBottom: 0, fontSize: 13.5, color: 'var(--text-muted)' }}>
            {company.description}
          </p>
        </div>
      </div>
      <Button variant="primary" size="sm" onClick={onVerify} loading={submitting}>
        Verify
      </Button>
    </div>
  );
}
