// Per-field validators specific to login vs. register.
// Lives in its own file so AuthForm.jsx can stay under 85 lines.
import {
  validateName,
  validateEmail,
  validatePassword,
  validateLoginPassword,
} from '../../utils/validators.js';

// mode: 'login' | 'register'
export function makeAuthValidator(mode) {
  return (name, value) => {
    if (mode === 'login') {
      if (name === 'email')    return validateEmail(value);
      if (name === 'password') return validateLoginPassword(value);
      return null;
    }
    if (name === 'name')     return validateName(value);
    if (name === 'email')    return validateEmail(value);
    if (name === 'password') return validatePassword(value);
    return null;
  };
}

// Maps an API error to a per-field message, when the API status tells us
// the error belongs to a specific input.
export function mapServerErrorToField(err, mode) {
  const status = err.response?.status;
  if (status === 409 && mode === 'register') {
    return { field: 'email', message: 'An account already exists for this email — try logging in instead' };
  }
  if (status === 401 && mode === 'login') {
    return { field: 'password', message: "That password doesn't match — check caps lock, or reset it" };
  }
  return null;
}
