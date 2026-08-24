import Button from '../../components/ui/Button.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import PipelineStepper from '../../components/PipelineStepper.jsx';

export default function ApplicationRow({ app, canWithdraw, onWithdraw }) {
  return (
    <div className="card">
      <div className="page-head" style={{ marginBottom: 10 }}>
        <div>
          <h3 style={{ marginBottom: 2 }}>{app.job?.title || 'Job'}</h3>
          <div className="job-meta" style={{ marginBottom: 0 }}>
            <span>{app.company?.name}</span>
            <span>{app.job?.location}</span>
          </div>
        </div>
        {canWithdraw && (
          <Button variant="danger" size="sm" onClick={onWithdraw}>Withdraw</Button>
        )}
        {!canWithdraw && <StatusBadge status={app.status} />}
      </div>
      <PipelineStepper status={app.status} />
    </div>
  );
}
