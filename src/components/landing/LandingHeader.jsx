import { useEffect, useRef, useState } from 'react';
import { landing } from '../../data/db.js';

export default function LandingHeader({ activePage }) {
  const dialogRef = useRef(null);
  const [panel, setPanel] = useState(null);

  useEffect(() => {
    if (panel && !dialogRef.current.open) dialogRef.current.showModal();
  }, [panel]);

  return (
    <header className="landing-header">
      <span aria-hidden="true" />
      <div className="landing-lockup">
        <a className="landing-brand" href="/" aria-label="RNS Institute of Technology, home">
          <img
            className="landing-college-logo"
            src={landing.collegeLogo}
            alt=""
            onError={event => { event.currentTarget.style.display = 'none'; }}
          />
          <span className="landing-college-name">
            <b>RNS</b>
            <span>Institute of<br />Technology</span>
          </span>
        </a>
        <a className="landing-club" href="/" aria-label="Antariksh home">
          <img className="landing-club-logo" src={landing.clubLogo} alt="Antariksh, the space club" />
        </a>
      </div>
      <nav className="landing-nav" aria-label="Main navigation">
        {landing.navigation.map(item => item.href ? (
          <a key={item.id} className={`landing-nav-${item.id}`} href={item.href} aria-current={activePage === item.id ? 'page' : undefined}>
            {item.label}
          </a>
        ) : item.description ? (
          <button key={item.id} className={`landing-nav-${item.id}`} type="button" aria-haspopup="dialog" onClick={() => setPanel(item)}>
            {item.label}
          </button>
        ) : (
          <button key={item.id} className={`landing-nav-${item.id}`} type="button" disabled>{item.label}</button>
        ))}
      </nav>
      <dialog className="landing-nav-dialog" aria-labelledby="landing-panel-title" ref={dialogRef} onClose={() => setPanel(null)}>
        <form method="dialog">
          <button type="submit" aria-label="Close" autoFocus>×</button>
        </form>
        <h2 id="landing-panel-title">{panel?.label}</h2>
        <p>{panel?.description}</p>
      </dialog>
    </header>
  );
}