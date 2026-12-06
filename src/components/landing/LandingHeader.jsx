import { landing } from '../../data/db.js';

export default function LandingHeader({ activePage }) {
  return (
    <header className="landing-header">
      <a className="landing-brand" href="/" aria-label="Antariksh home">
        <img src={landing.clubLogo} alt="" width="360" height="401" />
      </a>
      <nav className="landing-nav" aria-label="Main navigation">
        {landing.navigation.map(item => (
          <a key={item.id} className={`landing-nav-${item.id}`} href={item.href} aria-current={activePage === item.id ? 'page' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
      <img
        className="landing-institute-brand"
        src={landing.instituteLogo}
        alt={`${landing.institute}, Bengaluru`}
        width="480"
        height="208"
      />
    </header>
  );
}
