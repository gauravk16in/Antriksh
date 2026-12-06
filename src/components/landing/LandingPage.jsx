import LandingHero from './LandingHero.jsx';
import LandingEvents from './LandingEvents.jsx';
import LandingHeader from './LandingHeader.jsx';
import './landing.css';

export default function LandingPage({ eventsOnly = false }) {
  return (
    <>
      {eventsOnly && <div className="events-page-header"><LandingHeader /></div>}
      <main>
        {!eventsOnly && <LandingHero />}
        <LandingEvents />
      </main>
    </>
  );
}
