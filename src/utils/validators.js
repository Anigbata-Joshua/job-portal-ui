// Per-field validators. Every message is *specific* — see brief section 3.
// Each returns null when valid, or a string message when invalid.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateName = (v) => {
  if (!v || !v.trim()) return "Enter the name you'd like on your profile";
  return null;
};

export const validateEmail = (v) => {
  if (!v || !v.trim()) return 'Enter the email you sign in with';
  if (!EMAIL_RE.test(v.trim())) {
    return "That doesn't look like a valid email — check for typos";
  }
  return null;
};

// Used by login specifically — the API returns the same 401 message whether the
// email or the password is wrong, but we still want a specific copy here.
export const validateLoginPassword = (v) => {
  if (!v) return 'Enter your password';
  return null;
};

export const passwordRules = (v = '') => ({
  upper: /[A-Z]/.test(v),
  number: /\d/.test(v),
  special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?`~]/.test(v),
});

export const validatePassword = (v) => {
  if (!v) return 'Pick a password';
  const r = passwordRules(v);
  if (!r.upper)   return 'Add at least one uppercase letter';
  if (!r.number)  return 'Add at least one number';
  if (!r.special) return 'Add at least one special character (!@#$…)';
  return null;
};
