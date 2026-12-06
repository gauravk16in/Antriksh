import AboutPage from './components/about/AboutPage.jsx';
import LandingPage from './components/landing/LandingPage.jsx';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path === '/about') return <AboutPage />;
  return <LandingPage eventsOnly={path === '/events'} />;
}
