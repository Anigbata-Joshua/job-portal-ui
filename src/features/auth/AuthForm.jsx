import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { errorMessage } from '../../api/client.js';
import { useToast } from '../../components/ui/Toast.jsx';
import Button from '../../components/ui/Button.jsx';
import { Field, TextInput } from '../../components/ui/Field.jsx';
import PasswordRules from './PasswordRules.jsx';
import AuthTabs from './AuthTabs.jsx';
import { makeAuthValidator, mapServerErrorToField } from './authValidators.js';

// One form, two actions. Tabs pick login vs. register.
// Registration defaults to job_seeker; employers sign up the same way and
// create their company from /company once they're inside. The brief removed
// the visible role toggle.
export default function AuthForm() {
  const [mode, setMode] = useState('login');
  const isLogin = mode === 'login';

  const navigate = useNavigate();
  const { login, register } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  // Always register as a job_seeker. Employers get their `employer` role via
  // `POST /api/companies`, which auto-upgrades the user server-side.
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const switchMode = (next) => { setMode(next); setErrors({}); };

  const setField = (name, value) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  const onBlur = (name) => {
    const validator = makeAuthValidator(mode);
    const msg = validator(name, form[name]);
    setErrors((e) => ({ ...e, [name]: msg || undefined }));
  };

  const validateAll = () => {
    const validator = makeAuthValidator(mode);
    const next = {};
    for (const k of Object.keys(form)) {
      const msg = validator(k, form[k]);
      if (msg) next[k] = msg;
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;
    setSubmitting(true);
    try {
      const user = isLogin
        ? await login({ email: form.email, password: form.password })
        : await register({ name: form.name, email: form.email, password: form.password, role: 'job_seeker' });

      toast.push(
        isLogin
          ? `Welcome back, ${user.name.split(' ')[0]}`
          : `Account created — welcome, ${user.name.split(' ')[0]}`,
        'success'
      );

      const dest =
        user.role === 'admin' ? '/admin/pending' :
        user.role === 'job_seeker' ? '/jobs' :
        '/employer/dashboard';
      navigate(dest, { replace: true });
    } catch (err) {
      const fieldError = mapServerErrorToField(err, mode);
      if (fieldError) {
        setErrors((e) => ({ ...e, [fieldError.field]: fieldError.message }));
      } else {
        toast.push(errorMessage(err), 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-brand">Ledger</div>
        <div className="auth-tagline">{isLogin ? 'Sign in to continue' : 'Create your account'}</div>

        <AuthTabs value={mode} onChange={switchMode} />

        <form onSubmit={submit} noValidate>
          {!isLogin && (
            <Field label="Full name" error={errors.name}>
              <TextInput
                value={form.name}
                onChange={(e) => setField('name', e.target.value)}
                onBlur={() => onBlur('name')}
                error={errors.name}
                autoComplete="name"
                placeholder="Ada Lovelace"
              />
            </Field>
          )}

          <Field label="Email" error={errors.email}>
            <TextInput
              type="email"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              onBlur={() => onBlur('email')}
              error={errors.email}
              autoComplete="email"
              placeholder="you@company.com"
            />
          </Field>

          <Field label="Password" error={errors.password}>
            <div style={{ position: 'relative' }}>
              <TextInput
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => setField('password', e.target.value)}
                onBlur={() => onBlur('password')}
                error={errors.password}
                autoComplete={isLogin ? 'current-password' : 'new-password'}
                placeholder={isLogin ? 'Your password' : 'At least 8 characters'}
                style={{ paddingRight: 40 }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                style={{
                  position: 'absolute',
                  right: 8,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  padding: 6,
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {!isLogin && <PasswordRules value={form.password} />}
          </Field>

          <Button type="submit" variant="primary" block loading={submitting} style={{ marginTop: 8 }}>
            {isLogin
              ? (submitting ? 'Signing in…' : 'Sign in')
              : (submitting ? 'Creating account…' : 'Create account')}
          </Button>
        </form>

        <div className="auth-switch">
          {isLogin ? (
            <>New here? <Link to="/auth" onClick={(e) => { e.preventDefault(); switchMode('register'); }}>Create an account</Link></>
          ) : (
            <>Already have an account? <Link to="/auth" onClick={(e) => { e.preventDefault(); switchMode('login'); }}>Sign in</Link></>
          )}
        </div>
      </div>
    </div>
  );
}
