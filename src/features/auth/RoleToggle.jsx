// Segmented control for job_seeker / employer during register.
// role toggle only sets the role field — fields shown are the same for both
// (name, email, password) per the real API contract.
const OPTIONS = [
  { value: 'job_seeker', title: 'Job seeker', desc: 'Apply to roles and track your applications' },
  { value: 'employer',   title: 'Employer',   desc: 'Post jobs, review applicants, schedule interviews' },
];

export default function RoleToggle({ value, onChange }) {
  return (
    <div className="role-grid">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={'role-card' + (value === opt.value ? ' active' : '')}
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
        >
          <h4>{opt.title}</h4>
          <p>{opt.desc}</p>
        </button>
      ))}
    </div>
  );
}
