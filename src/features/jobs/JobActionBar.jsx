// Banner shown on a job page when the viewer can't apply (not logged in,
// or signed in with a non job-seeker account). The actual apply+save buttons
// are inlined in JobDetail.jsx so they can compose with React Query state.
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Banner from '../../components/ui/Banner.jsx';

export default function JobActionBar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (user && user.role !== 'job_seeker') {
    return (
      <Banner type="info">
        You're signed in as a non job-seeker account — apply is unavailable for your role.
      </Banner>
    );
  }
  if (!user) {
    return (
      <Banner type="info">
        Want to apply?{' '}
        <a href="/auth" onClick={(e) => { e.preventDefault(); navigate('/auth'); }}>Sign in</a>
        {' '}or create a job-seeker account.
      </Banner>
    );
  }
  return null;
}
