import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// roles: optional array of allowed roles. Omit to allow any logged-in user.
export default function ProtectedRoute({ children, roles }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  if (roles && !roles.includes(user.role)) {
    return (
      <div className="empty-state">
        <h3>Not available for your role</h3>
        <p>This page is only for {roles.join(' / ')} accounts.</p>
      </div>
    );
  }

  return children;
}
