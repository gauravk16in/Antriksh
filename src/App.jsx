import { lazy, Suspense } from 'react';
import AboutPage from './components/about/AboutPage.jsx';
import LandingPage from './components/landing/LandingPage.jsx';

const TrackerShell = lazy(() => import('./components/TrackerShell.jsx'));

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path === '/about') return <AboutPage />;

  if (path === '/events') {
    return (
      <Suspense fallback={<main className="tracker-page" role="status">Loading the tracker…</main>}>
        <TrackerShell />
      </Suspense>
    );
  }

  return <LandingPage />;
}
