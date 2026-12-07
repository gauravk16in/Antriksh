import { about } from '../../data/db.js';
import ClubPageLayout from '../ClubPageLayout.jsx';
import './about.css';

export default function AboutPage() {
  return (
    <ClubPageLayout activePage="about" title={about.title} image={about.image}>
      <section className="about-description" aria-label="About ANTARIKSH">
       <p>{about.description}</p>
      </section>
      <section className="about-inauguration" aria-labelledby="about-inauguration-title">
        <time className="landing-kicker" dateTime={about.inauguration.date}>{about.inauguration.dateLabel}</time>
        <h2 id="about-inauguration-title">{about.inauguration.title}</h2>
        {about.inauguration.paragraphs.map(({ id, text }) => <p key={id}>{text}</p>)}
      </section>
    </ClubPageLayout>
  );
}
