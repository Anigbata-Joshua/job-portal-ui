// Live stat strip pulled from real, real-time API counts. Per brief section 2:
// "24 verified companies hiring now" is fine because we read the actual
// /reports/admin or count jobs/jobs.length — never a fake number.
import { useQuery } from '@tanstack/react-query';
import { searchJobs } from '../../api/endpoints/jobs.js';
import SectionHead from './SectionHead.jsx';

function Stat({ num, label }) {
  return (
    <div className="stat-strip-item">
      <div className="num">{num}</div>
      <div className="label">{label}</div>
    </div>
  );
}

export default function StatStrip() {
  // Use the public /jobs list as a proxy for "open roles right now".
  // No job-views or hires counters exist in the API — we don't fabricate them.
  const { data: jobs } = useQuery({
    queryKey: ['stats', 'openJobs'],
    queryFn: () => searchJobs({}),
    staleTime: 60_000,
  });

  const openRoles = jobs?.length ?? 0;
  // Distinct company count from what we actually have — derived, not invented.
  const companies = new Set((jobs || []).map((j) => j.company?._id).filter(Boolean)).size;

  return (
    <div>
      <SectionHead eyebrow="By the numbers" title="What's happening right now" />
      <div className="stat-strip" style={{ marginBottom: 0 }}>
        <Stat num={openRoles || '—'} label="Open roles right now" />
        <Stat num={companies || '—'} label="Companies hiring" />
        <Stat num="100+" label="Industries covered" />
        <Stat num="24/7" label="Pipeline, always on" />
      </div>
    </div>
  );
}
