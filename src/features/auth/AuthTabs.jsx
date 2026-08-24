// Top-level segmented control: Sign in / Create account.
// Pulled out so AuthForm can stay under the 85-line budget.
export default function AuthTabs({ value, onChange }) {
  return (
    <div className="segmented">
      <button type="button" className={value === 'login' ? 'active' : ''} onClick={() => onChange('login')}>
        Sign in
      </button>
      <button type="button" className={value === 'register' ? 'active' : ''} onClick={() => onChange('register')}>
        Create account
      </button>
    </div>
  );
}
