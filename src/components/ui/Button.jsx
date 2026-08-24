// Pill-shaped primary button. variants: primary | dark | teal | ghost | danger
export default function Button({
  variant = 'primary',
  size,
  loading = false,
  block = false,
  children,
  className = '',
  ...rest
}) {
  const cls = [
    'btn',
    `btn-${variant}`,
    size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : '',
    block ? 'btn-block' : '',
    className,
  ].filter(Boolean).join(' ');
  return (
    <button className={cls} disabled={loading || rest.disabled} {...rest}>
      {loading && <span className="spinner-inline" aria-hidden="true" />}
      {children}
    </button>
  );
}
