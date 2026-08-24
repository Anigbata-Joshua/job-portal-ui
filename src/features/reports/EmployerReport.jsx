import { useQuery } from '@tanstack/react-query';
import { useEmployerReport } from '../../hooks/useApi.js';
import { getMyJobs } from '../../api/endpoints/jobs.js';
import StatTile from '../../components/charts/StatTile.jsx';
import BarChart from '../../components/charts/BarChart.jsx';
import WeeklyApplicationsChart from './WeeklyApplicationsChart.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Banner from '../../components/ui/Banner.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import StatusBadge from '../../components/ui/StatusBadge.jsx';
import RecentJobsTable from './RecentJobsTable.jsx';
import { errorMessage } from '../../api/client.js';
import { humanize } from '../../utils/formatters.js';

export default function EmployerReport() {
  const { data, isLoading, isError, error } = useEmployerReport();
  const { data: myJobs } = useQuery({
    queryKey: ['jobs', 'my'],
    queryFn: getMyJobs,
  });

  if (isError) return <Banner type="error">{errorMessage(error)}</Banner>;
  if (isLoading || !data) return <Skeleton height={400} />;

  const statusChart = (data.applicationsBreakdown || []).map((b) => ({
    label: humanize(b.status),
    count: b.count,
  }));

  return (
    <div>
      <div className="page-eyebrow">Employer</div>
      <h1 style={{ marginBottom: 20 }}>Hiring overview</h1>

      <div className="stat-row">
        <StatTile value={data.jobsCount}          label="Jobs posted" />
        <StatTile value={data.totalApplications}  label="Total applications" />
        <StatTile value={data.upcomingInterviews} label="Upcoming interviews" />
        <StatTile value={data.recruitersCount ?? 0} label="Recruiters" />
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 12 }}>Applications this week</h3>
        <WeeklyApplicationsChart jobs={myJobs || []} />
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 12 }}>Applications by status</h3>
        {statusChart.length === 0 ? (
          <EmptyState
            title="No applications yet"
            message="As applicants come in, you'll see them broken down here."
          />
        ) : (
          <BarChart data={statusChart} xKey="label" dataKey="count" />
        )}
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Recent job updates</h3>
        <RecentJobsTable jobs={myJobs || []} />
      </div>
    </div>
  );
}
