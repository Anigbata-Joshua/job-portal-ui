// Single source of truth for the stat-tile pattern used across dashboards.
// Numbers use tabular figures so digits align across rows.
export default function StatTile({ value, label }) {
  return (
    <div className="stat-box">
      <div className="stat-num">{value ?? '—'}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
