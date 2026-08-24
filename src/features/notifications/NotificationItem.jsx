import { timeAgo } from '../../utils/formatters.js';

export default function NotificationItem({ item, onMarkRead }) {
  return (
    <div
      className="card"
      style={{
        borderLeft: item.isRead ? undefined : '3px solid var(--teal)',
        cursor: item.isRead ? 'default' : 'pointer',
      }}
      onClick={onMarkRead}
      role={item.isRead ? undefined : 'button'}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ minWidth: 0 }}>
          <h3 style={{ marginBottom: 4 }}>{item.title}</h3>
          <p style={{ marginBottom: 0, color: 'var(--text-muted)' }}>{item.message}</p>
          <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 6 }}>
            {timeAgo(item.createdAt)}
          </div>
        </div>
        {!item.isRead && <span className="badge badge-teal">New</span>}
      </div>
    </div>
  );
}
