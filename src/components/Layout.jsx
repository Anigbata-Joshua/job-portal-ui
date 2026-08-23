import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const seekerLinks = [
  { to: '/jobs', label: 'Job board' },
  { to: '/applications', label: 'My applications' },
  { to: '/saved', label: 'Saved jobs' },
  { to: '/resumes', label: 'Resumes' },
  { to: '/notifications', label: 'Notifications' },
  { to: '/my-report', label: 'My activity' },
];

const employerLinks = [
  { to: '/company', label: 'My company' },
  { to: '/my-jobs', label: 'My postings' },
  { to: '/post-job', label: 'Post a job' },
  { to: '/reports', label: 'Report' },
  { to: '/notifications', label: 'Notifications' },
];

const adminLinks = [
  { to: '/admin/pending', label: 'Pending companies' },
  { to: '/admin/reports', label: 'Platform report' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const links =
    user.role === 'admin' ? adminLinks : user.role === 'job_seeker' ? seekerLinks : employerLinks;

  const roleLabel =
    { job_seeker: 'Job seeker', employer: 'Employer', recruiter: 'Recruiter', admin: 'Admin' }[
      user.role
    ] || user.role;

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
            onClick={() => {
              logout();
              navigate('/login');
            }}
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
