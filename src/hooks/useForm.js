import { useCallback, useState } from 'react';

// Tiny form state hook: tracks values, errors, touched fields, and submitting flag.
// Validates on blur (per brief section 3) and re-validates on submit.
export default function useForm({ initial, validate }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const setField = useCallback((name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    // Clear a server-supplied error for this field the moment the user edits it.
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  }, []);

  const onBlur = useCallback(
    (name) => {
      setTouched((t) => ({ ...t, [name]: true }));
      if (!validate) return;
      const msg = validate(name, values[name], values);
      setErrors((e) => ({ ...e, [name]: msg || undefined }));
    },
    [validate, values]
  );

  const validateAll = useCallback(() => {
    if (!validate) return true;
    const next = {};
    let ok = true;
    for (const k of Object.keys(values)) {
      const msg = validate(k, values[k], values);
      if (msg) { next[k] = msg; ok = false; }
    }
    setErrors(next);
    setTouched(
      Object.fromEntries(Object.keys(values).map((k) => [k, true]))
    );
    return ok;
  }, [validate, values]);

  // Set a server-provided error on a specific field (e.g. 409 on email).
  const setFieldError = useCallback((name, msg) => {
    setErrors((e) => ({ ...e, [name]: msg }));
  }, []);

  const reset = useCallback(() => {
    setValues(initial);
    setErrors({});
    setTouched({});
    setSubmitting(false);
  }, [initial]);

  return {
    values,
    errors,
    touched,
    submitting,
    setSubmitting,
    setField,
    setFieldError,
    onBlur,
    validateAll,
    reset,
  };
}
