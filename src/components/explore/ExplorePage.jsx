import { useEffect, useRef, useState } from 'react';
import { about, landing } from '../../data/db.js';
import AsteroidField from './AsteroidField.jsx';
import './explore.css';

// ===== EDIT HERE =====
// Put your Google Form (or other registration) link here
const REGISTRATION_LINK = 'https://forms.gle/your-registration-link';

const HACKATHON = {
  status: 'Registrations opening soon',
  title: 'Antariksh Technical Hackathon',
  tagline: 'Software in Space and Astronomy. Open innovation across engineering disciplines.',
  facts: [
    ['Format', 'Open innovation'],
    ['Theme', 'Space and astronomy'],
    ['Duration', '2 to 4 hours'],
    ['Category', 'Software-driven'],
    ['Date', 'To be announced']
  ],
  steps: ['2 to 4 members per team', 'Build for 2 to 4 hours', 'Open to all branches', 'Venue to be announced'],
  domains: ['MATLAB simulations', 'CAD design', 'Python and C++', 'AI and machine learning', 'APIs and integration', 'Space and astronomy data'],
  howTo: [
    'Register once per team on the Google Form, with your idea abstract',
    'Build a working prototype, simulation or demo',
    'Submit a final pitch deck before the hackathon ends'
  ],
  motto: 'Think Beyond Boundaries. Innovate for Space. Build for the Future.'
};
const OTHER_EVENTS = [{ title: 'Space Quiz', text: 'Details will be announced soon.' }];
const CREW = [
  { name: 'Venkatnaga Shreyas P. H', role: 'Founder & President', photo: '' },
  { name: 'Yuktha K Rajamanya', role: 'Vice-President', photo: '' }
];
// Put photos in public/assets and set src, for example src: '/assets/inauguration.jpg'
const GALLERY = [
  { caption: 'Inauguration', src: '' }, { caption: 'Photo 2', src: '' },
  { caption: 'Photo 3', src: '' }, { caption: 'Photo 4', src: '' }
];
// =====================

const hide = event => { event.currentTarget.style.display = 'none'; };
const initials = name => name.split(' ').map(word => word[0]).slice(0, 2).join('');

export default function ExplorePage({ embedded = false }) {
  const rootRef = useRef(null);
  const [inView, setInView] = useState(!embedded);
  const Body = embedded ? 'div' : 'main';

  useEffect(() => {
    if (!embedded) document.title = 'Events | Antariksh';
  }, [embedded]);

  // when shown under the scroll video, only run the asteroid animation while it is on screen
  useEffect(() => {
    if (!embedded) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '200px' });
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, [embedded]);

  return (
    <div className={`xp${embedded ? ' xp--embedded' : ''}`} ref={rootRef}>
      {inView && <AsteroidField />}

      <header className="xp-header">
        <a className="xp-brand" href="/" aria-label="Back to the home page">
          <img src={landing.collegeLogo} alt="" onError={hide} />
          <b>RNS</b>
          <span>Institute of<br />Technology</span>
        </a>
        <div className="xp-right">
                    <nav className="xp-nav" aria-label="Sections">
            <a href={embedded ? '#' : '/'}>Home</a>
            <a href="#events">Events</a>
            <a href="#gallery">Gallery</a>
            <a href="#crew">Crew</a>
            <a href="#about">About</a>
          </nav>
          <img className="xp-club" src={landing.clubLogo} alt="Antariksh, the space club" />
        </div>
      </header>

      <Body className="xp-main">
        <section className="xp-section" id="events">
          <p className="xp-kicker">Astronomy and Space Science Club</p>
          <h2>Events</h2>
          <article className="xp-card xp-hack">
            <div>
              <span className="xp-badge">{HACKATHON.status}</span>
              <h3>{HACKATHON.title}</h3>
              <p className="xp-lead">{HACKATHON.tagline}</p>
              <dl className="xp-facts">
                {HACKATHON.facts.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
              </dl>
              <a className="xp-btn" href={REGISTRATION_LINK} target="_blank" rel="noopener noreferrer">Register now</a>
            </div>
                        <ol className="xp-steps">
              {HACKATHON.steps.map(step => <li key={step}>{step}</li>)}
            </ol>
            <div className="xp-extra">
              <div>
                <h4>Project areas</h4>
                <ul className="xp-chips">{HACKATHON.domains.map(domain => <li key={domain}>{domain}</li>)}</ul>
              </div>
              <div>
                <h4>How it works</h4>
                <ol className="xp-how">{HACKATHON.howTo.map(item => <li key={item}>{item}</li>)}</ol>
              </div>
              <p className="xp-motto">{HACKATHON.motto}</p>
            </div>
          </article>
          <div className="xp-grid xp-more">
            {OTHER_EVENTS.map(event => (
              <article className="xp-tile" key={event.title}><h3>{event.title}</h3><p>{event.text}</p></article>
            ))}
          </div>
        </section>

        <section className="xp-section" id="gallery">
          <p className="xp-kicker">Moments</p>
          <h2>Gallery</h2>
          <div className="xp-grid xp-photos">
            {GALLERY.map(photo => (
              <figure className="xp-photo" key={photo.caption}>
                {photo.src ? <img src={photo.src} alt={photo.caption} loading="lazy" /> : <div className="xp-ph" aria-hidden="true" />}
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="xp-section" id="crew">
          <p className="xp-kicker">The people</p>
          <h2>Crew</h2>
          <div className="xp-grid">
            {CREW.map(member => (
              <article className="xp-tile xp-member" key={member.name}>
                <div className="xp-avatar">
                  {member.photo ? <img src={member.photo} alt={member.name} /> : initials(member.name)}
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="xp-section" id="about">
          <p className="xp-kicker">Who we are</p>
          <h2>About</h2>
          <p className="xp-about">
            Antariksh is the Astronomy and Space Science Club of {landing.institute}. {about.inauguration.paragraphs[0].text}
          </p>
          <a className="xp-link" href="/about">Read more about us</a>
        </section>
      </Body>

      <footer className="xp-footer">{landing.name} · {landing.institute}</footer>
    </div>
  );
}