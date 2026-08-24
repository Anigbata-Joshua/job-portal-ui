import { formatCurrency } from '../../utils/formatters.js';

// Renders the salary range line in a way that's consistent across the app.
// Returns null when neither bound is set — caller decides layout.
export default function SalaryRange({ job }) {
  if (!job.salaryMin && !job.salaryMax) return null;
  const fmt = (n) => formatCurrency(n, job.currency).replace(/[^\d.,]/g, '');
  return (
    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-muted)' }}>
      {job.currency || 'NGN'} {fmt(job.salaryMin)} – {fmt(job.salaryMax)}
    </p>
  );
}
