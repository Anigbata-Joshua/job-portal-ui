import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useJobs } from '../../hooks/useApi.js';
import Skeleton from '../../components/ui/Skeleton.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Avatar from '../../components/ui/Avatar.jsx';
import { formatCurrency, humanize } from '../../utils/formatters.js';
import Button from '../../components/ui/Button.jsx';

function FeaturedCard({ job }) {
  const salary =
    job.salaryMin || job.salaryMax
      ? formatCurrency(job.salaryMin, job.currency)
      : null;
  return (
    <motion.div
      className="featured-card"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.3 }}
    >
      <div className="head">
        <div style={{ display: 'flex', gap: 12, minWidth: 0 }}>
          <Avatar name={job.company?.name} src={job.company?.logo} size={44} />
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>
              {job.company?.name || 'Company'}
            </div>
            <h3 style={{ marginBottom: 2 }}>
              <Link to={`/jobs/${job._id}`}>{job.title}</Link>
            </h3>
          </div>
        </div>
        {salary && (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, color: 'var(--text-muted)' }}>
            {salary}
          </div>
        )}
      </div>

      <div className="meta">
        <span>{job.location}</span>
        <span>{humanize(job.workMode)}</span>
        <span>{humanize(job.employmentType)}</span>
        <span>{humanize(job.experienceLevel)}</span>
      </div>

      {!!job.skills?.length && (
        <div className="tag-row">
          {job.skills.slice(0, 4).map((s) => (
            <span className="tag" key={s}>{s}</span>
          ))}
        </div>
      )}
    </motion.div>
  );
}

function FeaturedSkeleton() {
  return (
    <div className="featured-card">
      <div style={{ display: 'flex', gap: 12 }}>
        <Skeleton height={44} width={44} radius={8} />
        <div style={{ flex: 1 }}>
          <Skeleton height={12} width="40%" />
          <div style={{ height: 8 }} />
          <Skeleton height={16} width="70%" />
        </div>
      </div>
      <Skeleton height={12} width="60%" />
      <div className="tag-row">
        <Skeleton height={20} width={60} />
        <Skeleton height={20} width={70} />
        <Skeleton height={20} width={50} />
      </div>
    </div>
  );
}

export default function FeaturedJobs() {
  // Featured = latest open jobs. The API's public GET /jobs returns only open
  // jobs and is ordered newest-first by default.
  const { data, isLoading } = useJobs({ limit: 6 });
  const jobs = (data || []).slice(0, 6);

  return (
    <section className="section">
      <div className="section-head">
        <div>
          <div className="page-eyebrow">Featured</div>
          <h2>Latest open roles</h2>
        </div>
        <Link to="/jobs">View all jobs →</Link>
      </div>

      <div className="featured-grid">
        {isLoading && Array.from({ length: 6 }).map((_, i) => <FeaturedSkeleton key={i} />)}
        {!isLoading && jobs.length === 0 && (
          <div style={{ gridColumn: '1 / -1' }}>
            <EmptyState
              title="No open roles just yet"
              message="New postings will appear here as verified companies publish them."
              action={<Button variant="primary" onClick={() => window.location.assign('/jobs')}>Browse the job board</Button>}
            />
          </div>
        )}
        {jobs.map((job) => <FeaturedCard key={job._id} job={job} />)}
      </div>
    </section>
  );
}
