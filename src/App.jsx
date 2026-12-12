import AboutPage from './components/about/AboutPage.jsx';
import LandingPage from './components/landing/LandingPage.jsx';
import TeamPage from './components/TeamPage.jsx';
import ExplorePage from './components/explore/ExplorePage.jsx';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '');
  if (path === '/about') return <AboutPage />;
  if (path === '/team') return <TeamPage />;
  if (path === '/events') return <ExplorePage />;
  return <LandingPage />;
}