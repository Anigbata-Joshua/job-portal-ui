// Inline page-level banner for success/error/info messages.
export default function Banner({ type = 'info', children, onDismiss }) {
  return (
    <div className={`banner banner-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
      {onDismiss && (
        <button
          onClick={onDismiss}
          style={{
            marginLeft: 12,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'inherit',
            fontSize: 13,
            padding: 0,
          }}
        >
          dismiss
        </button>
      )}
    </div>
  );
}
