import { Search, Send, LineChart } from 'lucide-react';
import SectionHead from './SectionHead.jsx';

// Three-step "how it works" — every actor (job seeker, employer, recruiter)
// finds their path described here in the middle of the home page.
//
//   1. Discover — job seekers browse roles; employers post roles. The
//      platform matches both on real filters (location, work mode,
//      employment type), not search-string hacks.
//   2. Apply    — applications move through a single pipeline everyone
//      can see: applied → screening → interview → offer / rejection.
//   3. Track    — every transition records who did what and when. The
//      dashboards above show live counts.
//
// Copy is intentionally generic; we don't fabricate testimonials or
// statistics — the actual numbers live in the StatStrip and dashboards.
const STEPS = [
  {
    n: '01',
    icon: Search,
    title: 'Discover',
    body:
      'Browse verified-company openings by role, location, work mode, or employment type. Save the ones worth coming back to.',
  },
  {
    n: '02',
    icon: Send,
    title: 'Apply',
    body:
      'Submit a resume with one click. Your application moves through a single, visible pipeline — no black hole, no guessing.',
  },
  {
    n: '03',
    icon: LineChart,
    title: 'Track',
    body:
      'See every status change the moment it happens. Employers and recruiters act in real time; candidates stay in the loop.',
  },
];

export default function HowItWorks() {
  return (
    <section className="home-section">
      <SectionHead
        eyebrow="How it works"
        title="From job board to offer, in three steps"
      />

      <div className="how-grid">
        {STEPS.map(({ n, icon: Icon, title, body }) => (
          <div key={n} className="how-card">
            <span className="step-num">Step {n}</span>
            <span className="step-icon"><Icon size={22} /></span>
            <h3>{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
