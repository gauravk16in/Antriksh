import { useEffect, useRef } from 'react';
import { events } from '../../data/db.js';
import EventSlide from './EventSlide.jsx';
import useEventScroll from './useEventScroll.js';
import './events.css';

export default function LandingEvents() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const viewportRef = useRef(null);
  const { activeIndex, goToEvent } = useEventScroll(sectionRef, stageRef, viewportRef, events.length);

  useEffect(() => {
    const stage = stageRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      stage.toggleAttribute('data-visible', entry.isIntersecting);
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="events"
      className="event-showcase"
      aria-labelledby="events-heading"
      data-scroll={events.length > 1 ? 'true' : undefined}
      style={{ '--event-steps': Math.max(events.length - 1, 0) }}
      tabIndex={-1}
      ref={sectionRef}
    >
      <div className="event-stage" ref={stageRef}>
        <div className="event-cosmos" aria-hidden="true">
          {events.map((event, index) => (
            <div className="event-world" key={event.id} data-tone={event.tone} style={{ '--scene-index': index }}>
              <div className="event-planet" />
            </div>
          ))}
        </div>
        <header className="event-stage-header">
          <h2 id="events-heading" className="landing-kicker">Upcoming events</h2>
          {events.length > 1 && <p className="event-scroll-hint" aria-hidden="true">Scroll to browse <span>↓</span></p>}
        </header>

        {events.length > 1 && (
          <nav className="event-navigation" aria-label="Choose an event">
            {events.map((event, index) => (
              <button
                key={event.id}
                type="button"
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => goToEvent(index)}
              >
                {event.title}
              </button>
            ))}
          </nav>
        )}

        <div className="event-viewport" ref={viewportRef}>
          {events.length ? (
            <div className="event-track">
              {events.map((event, index) => (
                <EventSlide key={event.id} event={event} active={index === activeIndex} />
              ))}
            </div>
          ) : (
            <p className="event-empty">New events will appear here when announced.</p>
          )}
        </div>
      </div>
    </section>
  );
}
