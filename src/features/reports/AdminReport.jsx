import { useAdminReport } from '../../hooks/useApi.js';
import StatTile from '../../components/charts/StatTile.jsx';
import BarChart from '../../components/charts/BarChart.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Banner from '../../components/ui/Banner.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import { errorMessage } from '../../api/client.js';
import { humanize } from '../../utils/formatters.js';

function breakdownToChart(rows, labelKey) {
  return (rows || []).map((r) => ({ label: humanize(r[labelKey]), count: r.count }));
}

export default function AdminReport() {
  const { data, isLoading, isError, error } = useAdminReport();

  if (isError) return <Banner type="error">{errorMessage(error)}</Banner>;
  if (isLoading || !data) return <Skeleton height={400} />;

  const appsChart = breakdownToChart(data.applicationsBreakdown, 'status');
  const interviewsChart = breakdownToChart(data.interviewsByStatus, 'status');

  return (
    <div>
      <div className="page-eyebrow">Admin</div>
      <h1 style={{ marginBottom: 20 }}>Platform report</h1>

      <div className="stat-row">
        <StatTile value={data.totalUsers}        label="Users" />
        <StatTile value={data.totalCompanies}    label="Companies" />
        <StatTile value={data.totalJobs}         label="Jobs" />
        <StatTile value={data.totalApplications} label="Applications" />
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 12 }}>Applications by status</h3>
        {appsChart.length === 0 ? (
          <EmptyState
            title="No applications yet"
            message="As the platform grows, the application funnel will appear here."
          />
        ) : (
          <BarChart data={appsChart} />
        )}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 12 }}>Interviews by status</h3>
        {interviewsChart.length === 0 ? (
          <EmptyState
            title="No interviews scheduled"
            message="Interviews scheduled across the platform will be summarized here."
          />
        ) : (
          <BarChart data={interviewsChart} color="#0E7C6B" />
        )}
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 12 }}>Jobs by status</h3>
        <BarChart data={breakdownToChart(data.jobsByStatus, 'status')} color="#1B1D27" />
      </div>

      <div className="card">
        <h3 style={{ marginBottom: 12 }}>Companies</h3>
        <table className="table-simple">
          <thead><tr><th>Status</th><th>Count</th></tr></thead>
          <tbody>
            {data.companiesVerification.map((r) => (
              <tr key={String(r.isVerified)}>
                <td>{r.isVerified ? 'Verified' : 'Pending'}</td>
                <td>{r.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
