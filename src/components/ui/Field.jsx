// Labeled input/select/textarea with inline error support.
// The error prop shows the specific message from validators/api — never generic.
export function Field({ label, error, hint, children }) {
  return (
    <div className="field">
      {label && <label>{label}</label>}
      {children}
      {error && <div className="field-error">{error}</div>}
      {!error && hint && <div className="field-hint">{hint}</div>}
    </div>
  );
}

export function TextInput({ error, ...rest }) {
  return <input className={error ? 'is-invalid' : ''} {...rest} />;
}

export function TextArea({ error, ...rest }) {
  return <textarea className={error ? 'is-invalid' : ''} {...rest} />;
}

export function Select({ error, children, ...rest }) {
  return (
    <select className={error ? 'is-invalid' : ''} {...rest}>
      {children}
    </select>
  );
}
