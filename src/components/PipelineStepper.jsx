// The signature visual element of the app: every application's journey
// through the hiring pipeline, rendered as a literal track. Rejected/
// withdrawn short-circuits the track in coral rather than pretending
// the job continues through the remaining steps.
const STEPS = ['applied', 'under_review', 'shortlisted', 'interview', 'offered'];

export default function PipelineStepper({ status }) {
  const isTerminalNegative = status === 'rejected' || status === 'withdrawn';
  const currentIndex = STEPS.indexOf(status);

  return (
    <div className="pipeline">
      {STEPS.map((step, i) => {
        let nodeState = 'upcoming';
        let labelState = '';
        if (isTerminalNegative) {
          nodeState = i === 0 ? 'done' : 'upcoming';
        } else if (i < currentIndex) {
          nodeState = 'done';
          labelState = 'done';
        } else if (i === currentIndex) {
          nodeState = 'current';
          labelState = 'current';
        }

        return (
          <span className="pipeline-step" key={step}>
            <span className={`pipeline-node ${nodeState}`} />
            <span className={`pipeline-label ${labelState}`}>{step.replace('_', ' ')}</span>
            {i < STEPS.length - 1 && (
              <span className={`pipeline-track ${i < currentIndex ? 'done' : ''}`} />
            )}
          </span>
        );
      })}
      {isTerminalNegative && (
        <span className="pipeline-step">
          <span className="pipeline-node rejected" />
          <span className="pipeline-label rejected">{status}</span>
        </span>
      )}
    </div>
  );
}
