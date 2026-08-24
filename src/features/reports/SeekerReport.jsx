import { useSeekerReport } from '../../hooks/useApi.js';
import StatTile from '../../components/charts/StatTile.jsx';
import BarChart from '../../components/charts/BarChart.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Banner from '../../components/ui/Banner.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { errorMessage } from '../../api/client.js';
import { humanize } from '../../utils/formatters.js';

export default function SeekerReport() {
  const { data, isLoading, isError, error } = useSeekerReport();

  if (isError) return <Banner type="error">{errorMessage(error)}</Banner>;
  if (isLoading) return <Skeleton height={300} />;
  if (!data) return null;

  const chartData = (data.applicationsBreakdown || []).map((b) => ({
    label: humanize(b.status),
    count: b.count,
  }));

  return (
    <div>
      <div className="page-eyebrow">Job Seeker</div>
      <h1 style={{ marginBottom: 20 }}>Your activity</h1>

      <div className="stat-row">
        <StatTile value={data.totalApplications} label="Applications sent" />
        <StatTile value={data.upcomingInterviews} label="Upcoming interviews" />
        <StatTile value={data.savedJobsCount}    label="Saved jobs" />
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Applications by status</h3>
        {chartData.length === 0 ? (
          <EmptyState title="No applications yet" message="Your applications will be summarized here." />
        ) : (
          <BarChart data={chartData} xKey="label" dataKey="count" />
        )}
      </div>
    </div>
  );
}
