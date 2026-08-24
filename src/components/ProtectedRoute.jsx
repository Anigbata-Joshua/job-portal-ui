import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';

// ProtectedRoute: requires a logged-in user. If `roles` is given, also
// enforces role membership — otherwise shows a friendly "not for your role"
// empty state instead of a hard redirect, so a user who lands here from a
// stale link isn't confused.
export default function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  if (roles && !roles.includes(user.role)) {
    return (
      <EmptyState
        title="Not available for your role"
        message={`This page is only for ${roles.join(' / ')} accounts.`}
      />
    );
  }
  return children;
}
