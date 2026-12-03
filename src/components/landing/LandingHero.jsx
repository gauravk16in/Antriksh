import { useRef } from 'react';
import { landing } from '../../data/db.js';
import LandingHeader from './LandingHeader.jsx';
import useFlightProgress from './useFlightProgress.js';

export default function LandingHero() {
  const sequenceRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const { film } = landing;
  useFlightProgress(sequenceRef, stageRef, videoRef);

  return (
    <div className="landing-flight" ref={sequenceRef}>
      <div className="landing-hero" ref={stageRef}>
        <div className="landing-scenes" aria-hidden="true">
          <img className="landing-image landing-opening" src={film.poster} alt="" fetchPriority="high" />
          {film.video && (
            <video
              ref={videoRef}
              className="landing-image landing-video"
              src={film.video}
              muted
              playsInline
              preload="auto"
              onLoadedData={event => event.currentTarget.classList.add('is-ready')}
              onError={event => event.currentTarget.classList.remove('is-ready')}
            />
          )}
        </div>
        <LandingHeader />
        <div className="landing-masthead" aria-hidden="true">
          <span>{landing.name}</span>
          <div className="landing-identity">
            <svg className="landing-identity-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M10.59 3.01a9 9 0 1 0 8.51 12.91 7.8 7.8 0 0 1-8.51-12.91Z" fill="currentColor" />
              <circle cx="19.6" cy="5.3" r="1.65" fill="#3177b1" />
            </svg>
            {landing.clubLabel}
          </div>
        </div>
        <div className="landing-feature">
          <div className="landing-feature-copy">
            <p className="landing-kicker">{landing.institute}</p>
            <h1>{landing.headline}</h1>
          </div>
          <a className="landing-cta" href="#events">
            <span>Explore events</span>
            <span className="landing-cta-icon" aria-hidden="true">↓</span>
          </a>
        </div>
        <p className="landing-scroll-cue">Scroll to explore <span aria-hidden="true">↓</span></p>
        <p className="landing-footage-credit">{film.credit}</p>
      </div>
    </div>
  );
}
