// Live password-rule checklist. Each rule ticks green as it passes —
// not a single pass/fail message (per brief section 3).
import { passwordRules } from '../../utils/validators.js';

const RULES = [
  { key: 'upper',   label: 'One uppercase letter' },
  { key: 'number',  label: 'One number' },
  { key: 'special', label: 'One special character (!@#$…)' },
];

export default function PasswordRules({ value }) {
  const r = passwordRules(value);
  return (
    <div className="password-rules" aria-live="polite">
      {RULES.map(({ key, label }) => (
        <div key={key} className={'password-rule' + (r[key] ? ' met' : '')}>
          <span className="dot" aria-hidden="true">{r[key] ? '✓' : ''}</span>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
