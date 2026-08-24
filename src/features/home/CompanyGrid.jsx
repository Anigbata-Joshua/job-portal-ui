import { motion } from 'framer-motion';
import { useJobs } from '../../hooks/useApi.js';
import Skeleton from '../../components/ui/Skeleton.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Avatar from '../../components/ui/Avatar.jsx';

// There is no GET /companies listing endpoint in the API (see apidoc.md).
// Per brief section 2 we don't fabricate a /companies fetch. Instead, we
// derive "verified companies hiring now" from the jobs we already have —
// each open job comes with a populated `company` record including
// `isVerified` and `logo`. Real data, no invented endpoints.
export default function CompanyGrid() {
  const { data: jobs, isLoading } = useJobs({ limit: 100 });

  const byCompany = new Map();
  for (const j of jobs || []) {
    if (!j.company) continue;
    const c = j.company;
    if (!byCompany.has(c._id)) {
      byCompany.set(c._id, { ...c, openJobs: 0 });
    }
    byCompany.get(c._id).openJobs += 1;
  }

  const companies = [...byCompany.values()]
    .sort((a, b) => Number(b.isVerified) - Number(a.isVerified) || b.openJobs - a.openJobs)
    .slice(0, 8);

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="page-eyebrow">Companies</div>
          <h2>Top hiring companies</h2>
        </div>
      </div>

      <div className="company-grid">
        {isLoading && Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="company-card">
            <Skeleton height={48} width={48} radius={8} />
            <Skeleton height={16} width="60%" />
            <Skeleton height={12} width="40%" />
          </div>
        ))}

        {!isLoading && companies.length === 0 && (
          <div style={{ gridColumn: '1 / -1' }}>
            <EmptyState
              title="No companies hiring right now"
              message="Verified companies with open roles will show up here."
            />
          </div>
        )}

        {companies.map((c) => (
          <motion.div
            key={c._id}
            className="company-card"
            initial={{ opacity: 0, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25 }}
          >
            <Avatar name={c.name} src={c.logo} size={48} />
            <div>
              <h4>{c.name}</h4>
              <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
                {c.industry || 'Hiring team'} · {c.openJobs} open role{c.openJobs === 1 ? '' : 's'}
              </div>
            </div>
            <div style={{ marginTop: 'auto' }}>
              {c.isVerified ? (
                <span className="badge badge-teal">Verified</span>
              ) : (
                <span className="badge badge-amber">Pending</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
