import { useNavigate } from 'react-router-dom';
import TopBar from '../features/home/TopBar.jsx';
import Hero from '../features/home/Hero.jsx';
import StatStrip from '../features/home/StatStrip.jsx';
import HowItWorks from '../features/home/HowItWorks.jsx';
import CategoryRow from '../features/home/CategoryRow.jsx';
import FeaturedJobs from '../features/home/FeaturedJobs.jsx';
import CompanyGrid from '../features/home/CompanyGrid.jsx';
import CtaBand from '../features/home/CtaBand.jsx';
import Footer from '../features/home/Footer.jsx';

// Pure composition — no state, no fetching. Each feature section is its own
// file under features/home/. This page is the public landing.
//
// Sections alternate surface so the page reads as distinct movements
// instead of one long paper strip:
//   hero (ink, rounded) → stats (paper-2 strip) → how-it-works (paper) →
//   categories (paper-2) → featured jobs (paper) → companies (paper-2) →
//   CTA (ink, rounded) → footer.
//
// The `.home-container` class centers the column (margin: 0 auto) and caps
// the max-width — fixing the previous "shifted right" perception.
export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="home">
      <div className="home-container">
        <TopBar />
        <Hero onSearch={(q) => navigate(`/jobs?search=${encodeURIComponent(q || '')}`)} />
      </div>

      <div className="home-container">
        <div className="home-section home-section--alt">
          <StatStrip />
        </div>
      </div>

      <div className="home-container">
        <HowItWorks />
      </div>

      <div className="home-container">
        <div className="home-section home-section--alt">
          <CategoryRow />
        </div>
      </div>

      <div className="home-container">
        <FeaturedJobs />
      </div>

      <div className="home-container">
        <div className="home-section home-section--alt" id="companies">
          <CompanyGrid />
        </div>
      </div>

      <div className="home-container">
        <CtaBand />
      </div>

      <div className="home-container">
        <Footer />
      </div>
    </div>
  );
}
