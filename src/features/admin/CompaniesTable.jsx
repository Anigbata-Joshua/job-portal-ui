import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { listAllCompanies, getCompanyReport, verifyCompany } from '../../api/endpoints/admin.js';
import Skeleton from '../../components/ui/Skeleton.jsx';
import Button from '../../components/ui/Button.jsx';
import Modal from '../../components/ui/Modal.jsx';
import EmptyState from '../../components/ui/EmptyState.jsx';
import Table from '../../components/ui/Table.jsx';
import { useToast } from '../../components/ui/Toast.jsx';
import { timeAgo } from '../../utils/formatters.js';

const TABS = [
  { value: 'all',      label: 'All' },
  { value: 'verified', label: 'Verified' },
  { value: 'pending',  label: 'Pending' },
];

// Small visible badge — uses our existing StatusBadge colors so seed and
// custom status values look consistent across the app.
function StatusPill({ isVerified }) {
  return (
    <span className={`badge ${isVerified ? 'badge-teal' : 'badge-amber'}`}>
      {isVerified ? 'Verified' : 'Pending'}
    </span>
  );
}

export default function CompaniesTable() {
  const toast = useToast();
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState('all');
  const [reportId, setReportId] = useState(null);

  const { data: companies, isLoading } = useQuery({
    queryKey: ['admin', 'companies', filter],
    queryFn: () => listAllCompanies(filter),
  });

  const { data: report, isLoading: reportLoading } = useQuery({
    queryKey: ['admin', 'companies', reportId, 'report'],
    queryFn: () => getCompanyReport(reportId),
    enabled: !!reportId,
  });

  const verify = useMutation({
    mutationFn: verifyCompany,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'companies'] });
      toast.push('Company verified', 'success');
    },
    onError: (err) => toast.push(err.response?.data?.message || 'Verify failed', 'error'),
  });

  return (
    <div>
      <div className="page-eyebrow">Admin</div>
      <h1 style={{ marginBottom: 20 }}>Companies</h1>

      <div role="tablist" style={{ display: 'flex', gap: 6, marginBottom: 18 }}>
        {TABS.map((t) => (
          <button
            key={t.value}
            type="button"
            role="tab"
            aria-selected={filter === t.value}
            className={'role-card' + (filter === t.value ? ' active' : '')}
            style={{ flex: '0 0 auto', padding: '8px 14px', minWidth: 80, textAlign: 'center' }}
            onClick={() => setFilter(t.value)}
          >
            <h4 style={{ margin: 0 }}>{t.label}</h4>
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="card">
          <Skeleton height={20} width="40%" />
          <div style={{ height: 10 }} />
          <Skeleton height={14} width="70%" />
        </div>
      ) : (companies?.length ?? 0) === 0 ? (
        <EmptyState
          title={`No ${filter === 'all' ? '' : filter + ' '}companies`}
          message="As companies register, they'll appear here."
        />
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <Table>
            <thead>
              <tr>
                <th style={{ width: 50 }}>S/N</th>
                <th>Name</th>
                <th>Location</th>
                <th>Owner</th>
                <th>Status</th>
                <th style={{ width: 200, textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((c, idx) => {
                const owner = c.owners && c.owners[0];
                return (
                  <tr key={c._id}>
                    <td>{idx + 1}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{c.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
                        {c.industry}{c.size ? ` · ${c.size}` : ''}
                      </div>
                    </td>
                    <td>{c.location || '—'}</td>
                    <td>{owner ? owner.name : '—'}</td>
                    <td><StatusPill isVerified={c.isVerified} /></td>
                    <td style={{ textAlign: 'right' }}>
                      <Button variant="ghost" size="sm" onClick={() => setReportId(c._id)}>Report</Button>
                      {!c.isVerified && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => verify.mutate(c._id)}
                          loading={verify.isPending && verify.variables === c._id}
                          style={{ marginLeft: 6 }}
                        >
                          Verify
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </div>
      )}

      {reportId && (
        <Modal title={report ? `Report — ${report.name}` : 'Loading report…'} onClose={() => setReportId(null)}>
          {reportLoading || !report ? (
            <Skeleton height={120} />
          ) : (
            <div>
              <div className="stat-row" style={{ marginBottom: 16 }}>
                <div className="stat-box"><div className="stat-num">{report.jobsCount}</div><div className="stat-label">Jobs</div></div>
                <div className="stat-box"><div className="stat-num">{report.applicationsCount}</div><div className="stat-label">Applications</div></div>
                <div className="stat-box"><div className="stat-num">{report.recruiters?.length ?? 0}</div><div className="stat-label">Recruiters</div></div>
              </div>

              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                Last activity: {report.lastActivity ? timeAgo(report.lastActivity) : 'No activity yet'}
              </p>

              <h4 style={{ marginTop: 16, marginBottom: 6 }}>Applications by status</h4>
              {report.applicationsByStatus.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>None.</p>
              ) : (
                <ul style={{ paddingLeft: 16, margin: 0 }}>
                  {report.applicationsByStatus.map((b) => (
                    <li key={b.status}>{b.status.replace(/_/g, ' ')} — {b.count}</li>
                  ))}
                </ul>
              )}

              <h4 style={{ marginTop: 16, marginBottom: 6 }}>Interviews by status</h4>
              {report.interviewsByStatus.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>None.</p>
              ) : (
                <ul style={{ paddingLeft: 16, margin: 0 }}>
                  {report.interviewsByStatus.map((b) => (
                    <li key={b.status}>{b.status.replace(/_/g, ' ')} — {b.count}</li>
                  ))}
                </ul>
              )}

              <h4 style={{ marginTop: 16, marginBottom: 6 }}>Owners</h4>
              {report.owners && report.owners.length > 0 ? (
                <ul style={{ paddingLeft: 16, margin: 0 }}>
                  {report.owners.map((o) => <li key={o._id}>{o.name} — {o.email}</li>)}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-muted)' }}>None.</p>
              )}
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
