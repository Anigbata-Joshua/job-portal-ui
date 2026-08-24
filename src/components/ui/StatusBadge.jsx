// Single source of truth for status colors across the app.
// Adding a new status here automatically styles it everywhere it's used.
const tone = {
  // application / job statuses
  applied:      'neutral',
  under_review: 'amber',
  shortlisted:  'amber',
  interview:    'teal',
  offered:      'green',  // distinct from 'interview' so the eye can tell at a glance
  rejected:     'coral',
  withdrawn:    'coral',
  open:         'teal',
  closed:       'neutral',
  draft:        'amber',
  // interview statuses
  scheduled:    'teal',
  accepted:     'green',
  declined:     'coral',
  completed:    'neutral',
  cancelled:    'coral',
  rescheduled:  'amber',
  no_show:      'coral',
};

export default function StatusBadge({ status }) {
  const cls = tone[status] || 'neutral';
  const label = status ? status.replace(/_/g, ' ') : 'unknown';
  return <span className={`badge badge-${cls}`}>{label}</span>;
}
