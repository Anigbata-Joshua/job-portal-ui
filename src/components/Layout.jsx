import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { humanize } from '../utils/formatters.js';

// Navigation per role. Note: there's NO chat/messaging item anywhere.
// The reference screenshot's "Messages" slot is renamed to "Notifications"
// because no chat endpoints exist in the API (brief section 2).
const SEEKER_LINKS = [
  { to: '/jobs',          label: 'Job board' },
  { to: '/applications',  label: 'My applications' },
  { to: '/saved',         label: 'Saved jobs' },
  { to: '/resumes',       label: 'Resumes' },
  { to: '/notifications', label: 'Notifications' },
  { to: '/my-report',     label: 'My activity' },
];

const EMPLOYER_LINKS = [
  { to: '/company',       label: 'My company' },
  { to: '/my-jobs',       label: 'My postings' },
  { to: '/post-job',      label: 'Post a job' },
  { to: '/reports',       label: 'Hiring report' },
  { to: '/notifications', label: 'Notifications' },
];

const ADMIN_LINKS = [
  { to: '/admin/pending', label: 'Pending companies' },
  { to: '/admin/reports', label: 'Platform report' },
  { to: '/notifications', label: 'Notifications' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links =
    user.role === 'admin' ? ADMIN_LINKS :
    user.role === 'job_seeker' ? SEEKER_LINKS :
    EMPLOYER_LINKS;

  const roleLabel = humanize(user.role);

  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <div className="brand">Ledger</div>
          <div className="brand-sub">Hiring, tracked</div>
        </div>

        <div className="nav-group">
          <div className="nav-label">Navigate</div>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="user-card">
          <div className="user-name">{user.name}</div>
          <div className="user-role">{roleLabel}</div>
          <button
            className="signout-btn"
            onClick={() => { logout(); navigate('/auth'); }}
          >
            Sign out
          </button>
        </div>
      </aside>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}
