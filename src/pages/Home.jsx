import { useNavigate } from 'react-router-dom';
import TopBar from '../features/home/TopBar.jsx';
import Hero from '../features/home/Hero.jsx';
import StatStrip from '../features/home/StatStrip.jsx';
import CategoryRow from '../features/home/CategoryRow.jsx';
import FeaturedJobs from '../features/home/FeaturedJobs.jsx';
import CompanyGrid from '../features/home/CompanyGrid.jsx';
import CtaBand from '../features/home/CtaBand.jsx';
import Footer from '../features/home/Footer.jsx';

// Pure composition — no state, no fetching. Each feature section is its own
// file under features/home/. This page is the public landing.
export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="home">
      <div className="main" style={{ maxWidth: 1240 }}>
        <TopBar />
        <Hero onSearch={(q) => navigate(`/jobs?search=${encodeURIComponent(q || '')}`)} />
        <StatStrip />
        <CategoryRow />
        <FeaturedJobs />
        <div id="companies"><CompanyGrid /></div>
        <CtaBand />
        <Footer />
      </div>
    </div>
  );
}
