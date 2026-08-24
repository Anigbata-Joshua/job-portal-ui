import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';

// Decorative floating "photo" cards — purely visual, no real data behind them.
// Per brief section 2: do not fabricate testimonials or avatars implying user
// data we don't have. These are abstract placeholders, not pretending to be
// real candidates.
const PHOTOS = ['Eng', 'Ops', 'Prod', 'Sci', 'Biz', 'Des'];

export default function Hero({ onSearch }) {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="hero-photos" aria-hidden="true">
        {PHOTOS.map((label, i) => (
          <div key={i} className="hero-photo">{label}</div>
        ))}
      </div>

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
    </section>
  );
}
