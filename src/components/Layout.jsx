import { NavLink, Outlet } from 'react-router-dom';
import {
  Briefcase, FileText, Bookmark, FileSignature, Bell,
  BarChart2, Building2, ListChecks, PlusSquare, PieChart,
  ShieldCheck, LayoutDashboard,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import TopBar from './TopBar.jsx';
import Footer from './Footer.jsx';

// Navigation per role, with a Lucide icon per link. The brief removes the
// "Navigate" header and adds icons for visual scannability.
const ICONS = {
  '/jobs':          Briefcase,
  '/applications':  FileText,
  '/saved':         Bookmark,
  '/resumes':       FileSignature,
  '/notifications': Bell,
  '/my-report':     BarChart2,
  '/company':       Building2,
  '/my-jobs':       ListChecks,
  '/post-job':      PlusSquare,
  '/reports':       PieChart,
  '/admin/pending': ShieldCheck,
  '/admin/reports': LayoutDashboard,
};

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
  // ProtectedRoute already gates this route, but if we ever render Layout
  // without a user (deep link, race condition), bail out cleanly.
  const { user } = useAuth();
  if (!user) return null;

  const links =
    user.role === 'admin' ? ADMIN_LINKS :
    user.role === 'job_seeker' ? SEEKER_LINKS :
    EMPLOYER_LINKS;

  return (
    <div className="shell">
      <aside className="sidebar">
        <div>
          <div className="brand">Ledger</div>
          <div className="brand-sub">Hiring, tracked</div>
        </div>

        <div className="nav-group">
          {links.map((l) => {
            const Icon = ICONS[l.to] || Briefcase;
            return (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
              >
                <Icon size={16} />
                <span>{l.label}</span>
              </NavLink>
            );
          })}
        </div>
      </aside>

      <div className="main-col">
        <TopBar />
        <main className="main">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
}
