import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../../components/ui/Button.jsx';

// Minimal top-bar for the public homepage. Once a user is logged in,
// the app shell's sidebar takes over and this header isn't shown.
export default function TopBar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="topbar">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <div className="brand" style={{ marginBottom: 0 }}>Ledger</div>
      </Link>
      <div className="nav">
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
    </div>
  );
}
