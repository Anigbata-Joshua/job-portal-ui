import { useQueries } from '@tanstack/react-query';
import { getApplicantsForJob } from '../../api/endpoints/applications.js';
import BarChart from '../../components/charts/BarChart.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';

// Bucket applicants createdAt into the last 7 days.
// Returns an array of 7 points, oldest -> newest, with weekday labels.
function bucketByDay(applications = []) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const buckets = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    buckets.push({
      key: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
      count: 0,
    });
  }
  for (const a of applications) {
    if (!a.createdAt) continue;
    const d = new Date(a.createdAt);
    if (Number.isNaN(d.getTime())) continue;
    const key = d.toISOString().slice(0, 10);
    const b = buckets.find((x) => x.key === key);
    if (b) b.count += 1;
  }
  return buckets;
}

// WeeklyApplicationsChart fetches applicants per job in parallel and renders
// a 7-day bar chart of application volume.
//
// API gap: the brief asks for a weekly applications chart, but
// /reports/employer only returns status-bucketed counts, not a time series.
// Rather than invent one, we derive it from real data: each employer's job
// contributes its applicants, and we bucket by createdAt. Counts are real.
export default function WeeklyApplicationsChart({ jobs = [] }) {
  const activeJobs = jobs.filter((j) => j.status !== 'closed');

  const queries = useQueries({
    queries: activeJobs.map((j) => ({
      // Reuses the same key as ApplicantList so any mutation that invalidates
      // the per-job applicant list also refreshes this chart.
      queryKey: ['applicants', j._id],
      queryFn: () => getApplicantsForJob(j._id),
      staleTime: 30_000,
    })),
  });

  const allLoaded = queries.every((q) => !q.isLoading);
  if (!allLoaded) return <Skeleton height={240} />;

  const applications = queries.flatMap((q) => q.data || []);
  const data = bucketByDay(applications);

  return (
    <div>
      <BarChart data={data} xKey="label" dataKey="count" />
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8, textAlign: 'right' }}>
        {applications.length} application{applications.length === 1 ? '' : 's'} in the last 7 days
      </div>
    </div>
  );
}
