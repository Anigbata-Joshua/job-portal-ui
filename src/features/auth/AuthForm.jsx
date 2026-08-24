import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { errorMessage } from '../../api/client.js';
import { useToast } from '../../components/ui/Toast.jsx';
import Button from '../../components/ui/Button.jsx';
import { Field, TextInput } from '../../components/ui/Field.jsx';
import RoleToggle from './RoleToggle.jsx';
import PasswordRules from './PasswordRules.jsx';
import AuthTabs from './AuthTabs.jsx';
import { makeAuthValidator, mapServerErrorToField } from './authValidators.js';

// One form, two actions. Tabs pick login vs. register; within register, the
// role toggle picks job_seeker vs. employer.
export default function AuthForm() {
  const [mode, setMode] = useState('login');
  const isLogin = mode === 'login';

  const navigate = useNavigate();
  const { login, register } = useAuth();
  const toast = useToast();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [role, setRole] = useState('job_seeker');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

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
        : await register({ name: form.name, email: form.email, password: form.password, role });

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
            <TextInput
              type="password"
              value={form.password}
              onChange={(e) => setField('password', e.target.value)}
              onBlur={() => onBlur('password')}
              error={errors.password}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              placeholder={isLogin ? 'Your password' : 'At least 8 characters'}
            />
            {!isLogin && <PasswordRules value={form.password} />}
          </Field>

          {!isLogin && (
            <>
              <div style={{ marginTop: 18, marginBottom: 4, fontSize: 12.5, fontWeight: 600 }}>I am a</div>
              <RoleToggle value={role} onChange={setRole} />
            </>
          )}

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
