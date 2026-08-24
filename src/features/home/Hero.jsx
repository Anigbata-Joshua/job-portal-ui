import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';

// Static "live pipeline" visual that sits to the right of the hero copy on
// ≥ 980px viewports and stacks underneath on smaller screens. Pure visual
// example — copy explicitly reads as illustrative so we don't imply real
// candidate data. Uses our existing .pipeline + .badge-* styles so it
// stays consistent with the dashboards.
const PIPELINE_ROWS = [
  { role: 'Senior Frontend Engineer', company: 'AURELIA LABS',   done: 4, current: 'interview',  total: 5 },
  { role: 'Product Designer',         company: 'NORTHWIND CO.',   done: 2, current: 'screening',  total: 5 },
  { role: 'Data Scientist',           company: 'MERIDIAN HEALTH', done: 3, current: 'offer',      total: 5 },
];

const STEP_LABELS = ['applied', 'screening', 'interview', 'offer', 'closed'];

function MiniPipeline({ done, current }) {
  return (
    <div className="pipeline" aria-hidden="true">
      {STEP_LABELS.map((label, i) => {
        const isDone = i < done;
        const isCurrent = label === current;
        const cls = isCurrent ? 'current' : isDone ? 'done' : '';
        return (
          <div key={label} className="pipeline-step">
            <span className={'pipeline-node ' + cls} />
            {i < STEP_LABELS.length - 1 && (
              <span className={'pipeline-track ' + (i < done ? 'done' : '')} />
            )}
            {isCurrent && <span className="pipeline-label current">{label}</span>}
          </div>
        );
      })}
    </div>
  );
}

export default function Hero({ onSearch }) {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="hero-grid">
        <motion.div
          className="hero-inner"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <span className="hero-eyebrow">Hiring, tracked end-to-end</span>
          <h1>
            The pipeline <em>behind</em><br />your next great hire.
          </h1>
          <p className="hero-sub">
            Discover open roles, track every application, and move from
            &ldquo;applied&rdquo; to &ldquo;offered&rdquo; — without losing a beat.
          </p>

          <form
            className="hero-search"
            onSubmit={(e) => {
              e.preventDefault();
              const q = new FormData(e.currentTarget).get('q');
              onSearch?.(q);
            }}
          >
            <input
              name="q"
              placeholder="Search by role, skill, or company…"
              aria-label="Search jobs"
            />
            <Button type="submit" variant="primary">Find jobs</Button>
          </form>

          <div style={{ marginTop: 24, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Button variant="ghost" onClick={() => navigate('/auth')}>
              Create account
            </Button>
            <Button variant="dark" onClick={() => navigate('/jobs')}>
              Browse open roles
            </Button>
          </div>
        </motion.div>

        <motion.aside
          className="hero-pipeline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 0.61, 0.36, 1] }}
          aria-label="Example pipeline, illustrative"
        >
          <div className="hero-pipeline-head">
            <span>Live pipeline</span>
            <span className="live-dot">3 active</span>
          </div>

          <div className="hero-pipeline-row">
            {PIPELINE_ROWS.map((r) => (
              <div key={r.role} className="hero-pipeline-card">
                <div className="row">
                  <div style={{ minWidth: 0 }}>
                    <div className="role">{r.role}</div>
                    <div className="company">{r.company}</div>
                  </div>
                  <span className="badge badge-teal">{r.current}</span>
                </div>
                <MiniPipeline done={r.done} current={r.current} />
              </div>
            ))}
          </div>

          <div className="hero-pipeline-foot">Example pipeline · illustrative</div>
        </motion.aside>
      </div>
    </section>
  );
}
