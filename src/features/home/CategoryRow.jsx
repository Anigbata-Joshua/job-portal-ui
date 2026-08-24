import { useNavigate } from 'react-router-dom';

// Icon-led quick-category cards. Categories map to the same `employmentType`
// and `workMode` enums the API accepts as filters — clicking a card lands on
// /jobs with that filter pre-applied.
const CATEGORIES = [
  { icon: '⌘', label: 'Engineering',  q: { search: 'engineer' } },
  { icon: '✦', label: 'Design',       q: { search: 'design' } },
  { icon: '◎', label: 'Remote-first', q: { workMode: 'remote' } },
  { icon: '◴', label: 'Part-time',    q: { employmentType: 'part-time' } },
  { icon: '◊', label: 'Internships',  q: { employmentType: 'internship' } },
  { icon: '◐', label: 'Contract',     q: { employmentType: 'contract' } },
];

function buildQs(q) {
  const usp = new URLSearchParams();
  Object.entries(q).forEach(([k, v]) => v && usp.set(k, v));
  return usp.toString();
}

export default function CategoryRow() {
  const navigate = useNavigate();
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="page-eyebrow">Explore</div>
          <h2>Browse by category</h2>
        </div>
        <a href="/jobs">All open roles →</a>
      </div>

      <div className="category-row">
        {CATEGORIES.map((c) => (
          <button
            key={c.label}
            type="button"
            className="category-card"
            onClick={() => navigate(`/jobs?${buildQs(c.q)}`)}
          >
            <span className="category-icon" aria-hidden="true">{c.icon}</span>
            <div>
              <h4>{c.label}</h4>
              <p>See open roles</p>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
