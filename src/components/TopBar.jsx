import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, Briefcase } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNotifications, notifKeys } from '../hooks/useApi.js';
import { useQueryClient } from '@tanstack/react-query';
import { markRead } from '../api/endpoints/notifications.js';
import { humanize, timeAgo } from '../utils/formatters.js';

// TopBar — sticky header mounted inside every authenticated page.
// Two affordances:
//   1. Notification bell with unread badge + dropdown of recent items.
//   2. Avatar + chevron dropdown for the user (name, role, sign out).
// Clicks outside either dropdown close them.
export default function TopBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data } = useNotifications();
  const items = data?.notifications || [];
  const unread = items.filter((n) => !n.isRead).length;
  const latest = items.slice(0, 5);

  const [bellOpen, setBellOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const rootRef = useRef(null);

  // Close any open dropdown on outside click or Escape.
  useEffect(() => {
    const onDocClick = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setBellOpen(false);
        setUserOpen(false);
      }
    };
    const onKey = (e) => { if (e.key === 'Escape') { setBellOpen(false); setUserOpen(false); } };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleSignOut = () => {
    logout();
    navigate('/auth');
  };

  const handleMarkRead = async (id) => {
    await markRead(id);
    queryClient.invalidateQueries({ queryKey: notifKeys.all });
  };

  return (
    <header className="topbar" ref={rootRef}>
      <div className="topbar-left">
        <Link to="/" className="topbar-brand">
          <Briefcase size={16} />
          <span>Ledger</span>
        </Link>
      </div>

      <div className="topbar-right">
        <div className="topbar-dropdown-wrap">
          <button
            type="button"
            className="topbar-bell"
            aria-label={`Notifications, ${unread} unread`}
            aria-expanded={bellOpen}
            onClick={() => { setBellOpen((v) => !v); setUserOpen(false); }}
          >
            <Bell size={18} />
            {unread > 0 && <span className="topbar-bell-dot">{unread > 9 ? '9+' : unread}</span>}
          </button>

          {bellOpen && (
            <div className="topbar-dropdown">
              <div className="topbar-dropdown-head">
                <span>Notifications</span>
                <Link to="/notifications" onClick={() => setBellOpen(false)}>See all</Link>
              </div>
              {latest.length === 0 ? (
                <div className="topbar-dropdown-empty">You're all caught up.</div>
              ) : (
                latest.map((n) => (
                  <button
                    key={n._id}
                    type="button"
                    className={'topbar-notif' + (n.isRead ? '' : ' unread')}
                    onClick={() => { if (!n.isRead) handleMarkRead(n._id); setBellOpen(false); navigate('/notifications'); }}
                  >
                    <div className="topbar-notif-title">{n.title}</div>
                    <div className="topbar-notif-msg">{n.message}</div>
                    <div className="topbar-notif-meta">{timeAgo(n.createdAt)}</div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>

        <div className="topbar-dropdown-wrap">
          <button
            type="button"
            className="topbar-user"
            aria-label="Account menu"
            aria-expanded={userOpen}
            onClick={() => { setUserOpen((v) => !v); setBellOpen(false); }}
          >
            <span className="topbar-avatar">{user.name?.[0]?.toUpperCase() || '?'}</span>
            <span className="topbar-user-name">{user.name}</span>
            <ChevronDown size={14} />
          </button>

          {userOpen && (
            <div className="topbar-dropdown topbar-dropdown-right">
              <div className="topbar-user-info">
                <div className="topbar-user-info-name">{user.name}</div>
                <div className="topbar-user-info-role">{humanize(user.role)}</div>
              </div>
              <Link to="/notifications" className="topbar-menu-item" onClick={() => setUserOpen(false)}>
                <Bell size={15} /> Notifications
              </Link>
              <button type="button" className="topbar-menu-item danger" onClick={handleSignOut}>
                <LogOut size={15} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
