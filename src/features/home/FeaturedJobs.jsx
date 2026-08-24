import { Link } from 'react-router-dom';
import { useJobs } from '../../hooks/useApi.js';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Button from '../../components/ui/Button.jsx';
import { FeaturedJobCard, FeaturedJobSkeleton } from './FeaturedJobCard.jsx';
import SectionHead from './SectionHead.jsx';

// /jobs returns only open jobs, newest-first. We slice to 6 for the homepage.
export default function FeaturedJobs() {
  const { data, isLoading } = useJobs({ limit: 6 });
  const jobs = (data || []).slice(0, 6);

  return (
    <section className="home-section">
      <SectionHead
        eyebrow="Featured"
        title="Latest open roles"
        action={<Link to="/jobs">View all jobs →</Link>}
      />

      <div className="featured-grid">
        {isLoading && Array.from({ length: 6 }).map((_, i) => <FeaturedJobSkeleton key={i} />)}
        {!isLoading && jobs.length === 0 && (
          <div style={{ gridColumn: '1 / -1' }}>
            <EmptyState
              title="No open roles just yet"
              message="New postings will appear here as verified companies publish them."
              action={<Button variant="primary" onClick={() => window.location.assign('/jobs')}>Browse the job board</Button>}
            />
          </div>
        )}
        {jobs.map((job) => <FeaturedJobCard key={job._id} job={job} />)}
      </div>
    </section>
  );
}
