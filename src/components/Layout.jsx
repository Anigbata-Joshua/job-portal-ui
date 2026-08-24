import { useEffect, useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import {
  Briefcase, FileText, Bookmark, FileSignature, Bell,
  BarChart2, Building2, ListChecks, PlusSquare, PieChart,
  ShieldCheck, LayoutDashboard, X,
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

// Render the same nav list. Used both for the desktop sidebar and the
// mobile drawer so they stay in lockstep.
function NavList({ links, onNavigate }) {
  return (
    <div className="nav-group">
      {links.map((l) => {
        const Icon = ICONS[l.to] || Briefcase;
        return (
          <NavLink
            key={l.to}
            to={l.to}
            onClick={onNavigate}
            className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}
          >
            <Icon size={16} />
            <span>{l.label}</span>
          </NavLink>
        );
      })}
    </div>
  );
}

export default function Layout() {
  // ProtectedRoute already gates this route, but if we ever render Layout
  // without a user (deep link, race condition), bail out cleanly.
  const { user } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close the drawer on Escape, and on route change (via NavLink onClick).
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  // Lock body scroll while the drawer is open so the page underneath
  // doesn't pan on touch devices.
  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [drawerOpen]);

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

        <NavList links={links} />
      </aside>

      <div className="main-col">
        <TopBar onMenuToggle={() => setDrawerOpen((v) => !v)} />
        <main className="main">
          <Outlet />
        </main>
        <Footer />
      </div>

      {drawerOpen && (
        <>
          <div
            className="drawer-backdrop"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
          >
            <button
              type="button"
              className="drawer-close"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
            <div>
              <div className="brand" style={{ marginTop: 8 }}>Ledger</div>
              <div className="brand-sub">Hiring, tracked</div>
            </div>
            <NavList links={links} onNavigate={() => setDrawerOpen(false)} />
          </aside>
        </>
      )}
    </div>
  );
}
