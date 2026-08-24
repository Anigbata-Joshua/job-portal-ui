import StatTile from '../../components/charts/StatTile.jsx';

const TILES = [
  { key: 'applied',   label: 'Applied' },
  { key: 'scheduled', label: 'Scheduled for interview' },
  { key: 'offered',   label: 'Offered' },
  { key: 'rejected',  label: 'Rejected' },
];

export default function MyJobStatsTiles({ counts }) {
  return (
    <div className="stat-grid">
      {TILES.map((t) => (
        <StatTile key={t.key} value={counts[t.key] ?? 0} label={t.label} />
      ))}
    </div>
  );
}
