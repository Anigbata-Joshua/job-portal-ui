import { useAdminReport } from '../../hooks/useApi.js';
import StatTile from '../../components/charts/StatTile.jsx';
import BarChart from '../../components/charts/BarChart.jsx';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Banner from '../../components/ui/Banner.jsx';
import { errorMessage } from '../../api/client.js';
import { humanize } from '../../utils/formatters.js';

function breakdownToChart(rows, labelKey) {
  return (rows || []).map((r) => ({ label: humanize(r[labelKey]), count: r.count }));
}

export default function AdminReport() {
  const { data, isLoading, isError, error } = useAdminReport();

  if (isError) return <Banner type="error">{errorMessage(error)}</Banner>;
  if (isLoading || !data) return <Skeleton height={400} />;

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
        <h3 style={{ marginBottom: 12 }}>Users by role</h3>
        <BarChart data={breakdownToChart(data.usersByRole, 'role')} />
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <h3 style={{ marginBottom: 12 }}>Jobs by status</h3>
        <BarChart data={breakdownToChart(data.jobsByStatus, 'status')} color="#0E7C6B" />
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
