import { useEffect } from 'react';
import { about, landing } from '../../data/db.js';
import LandingHeader from '../landing/LandingHeader.jsx';
import './about.css';

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Antariksh — The Space Club';
  }, []);

  return (
    <div className="about-page">
      <LandingHeader activePage="about" />
      <main className="about-layout">
        <div className="about-copy">
          <p className="landing-kicker about-institute">{landing.institute}</p>
          <h1>{about.title}</h1>
          <section className="about-inauguration" aria-labelledby="about-inauguration-title">
            <time className="landing-kicker" dateTime={about.inauguration.date}>{about.inauguration.dateLabel}</time>
            <h2 id="about-inauguration-title">{about.inauguration.title}</h2>
            {about.inauguration.paragraphs.map(({ id, text }) => <p key={id}>{text}</p>)}
          </section>
        </div>
        <div className="about-art" aria-hidden="true">
          <img src={about.image} alt="" fetchpriority="high" />
        </div>
      </main>
    </div>
  );
}
