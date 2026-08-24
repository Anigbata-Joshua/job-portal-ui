import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../../components/ui/Button.jsx';

// Minimal top-bar for the public homepage. Once a user is logged in,
// the app shell's sidebar takes over and this header isn't shown.
// Class renamed from `.topbar` to `.home-topbar` to stop colliding with the
// dashboard's sticky topbar rule. Below 720px the nav collapses into a
// hamburger drawer that reuses the same drawer style as the dashboard.
export default function TopBar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setDrawerOpen(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const close = () => setDrawerOpen(false);

  return (
    <>
      <div className="home-topbar">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div className="brand" style={{ marginBottom: 0 }}>Ledger</div>
        </Link>
        <div className="nav nav-desktop">
          <a href="/jobs">Browse jobs</a>
          <a href="#companies">Companies</a>
          {user ? (
            <Button variant="dark" size="sm" onClick={() => navigate('/jobs')}>
              Open dashboard
            </Button>
          ) : (
            <>
              <Link to="/auth" style={{ textDecoration: 'none', fontWeight: 600 }}>Sign in</Link>
              <Button variant="primary" size="sm" onClick={() => navigate('/auth')}>
                Get started
              </Button>
            </>
          )}
        </div>
        <button
          type="button"
          className="home-topbar-burger"
          aria-label="Open menu"
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={18} />
        </button>
      </div>

      {drawerOpen && (
        <>
          <div className="drawer-backdrop" onClick={close} aria-hidden="true" />
          <aside
            className="drawer drawer-public"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <button
              type="button"
              className="drawer-close"
              onClick={close}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>
            <div>
              <div className="brand" style={{ marginTop: 8 }}>Ledger</div>
              <div className="brand-sub">Hiring, tracked</div>
            </div>
            <div className="nav-group">
              <a className="nav-link" href="/jobs" onClick={close}>Browse jobs</a>
              <a className="nav-link" href="#companies" onClick={close}>Companies</a>
            </div>
            <div className="drawer-divider" />
            <div className="drawer-cta">
              {user ? (
                <Button variant="dark" onClick={() => { close(); navigate('/jobs'); }}>
                  Open dashboard
                </Button>
              ) : (
                <>
                  <Button variant="ghost" onClick={() => { close(); navigate('/auth'); }}>
                    Sign in
                  </Button>
                  <Button variant="primary" onClick={() => { close(); navigate('/auth'); }}>
                    Get started
                  </Button>
                </>
              )}
            </div>
          </aside>
        </>
      )}
    </>
  );
}
