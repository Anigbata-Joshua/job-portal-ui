import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button.jsx';

export default function CtaBand() {
  const navigate = useNavigate();
  return (
    <section className="cta-band">
      <div>
        <h2>Ready to grow your team?</h2>
        <p>Post your first role in minutes. Verified companies can publish roles to the public board immediately.</p>
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <Button variant="primary" size="lg" onClick={() => navigate('/auth')}>
          Create employer account
        </Button>
        <Button variant="ghost" size="lg" onClick={() => navigate('/jobs')}>
          Browse jobs
        </Button>
      </div>
    </section>
  );
}
