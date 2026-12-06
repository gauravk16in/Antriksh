import EventDetails from '../EventDetails.jsx';
import EventRegistration from '../EventRegistration.jsx';

export default function EventSlide({ event, active }) {
  const registration = event.registration;
  const teamRegistration = registration?.method === 'google-form';

  return (
    <article className="event-slide" data-tone={event.tone} inert={active ? undefined : ''}>
      <div className="event-slide-layout">
        <div className="event-summary">
          <p className="landing-kicker">{event.theme || event.status}</p>
          <h3>{event.title}</h3>
          <p className="event-description">{event.description}</p>
        </div>
        <div className="event-details">
          <dl className="event-facts">
            <div><dt>Date</dt><dd>{event.date || 'To be announced'}</dd></div>
            <div><dt>Venue</dt><dd>{event.location || 'To be announced'}</dd></div>
            {event.teamSize && <div><dt>Team size</dt><dd>{event.teamSize}</dd></div>}
          </dl>
          {event.briefing && <EventDetails event={event} />}
          {registration?.method === 'individual' && <EventRegistration event={event} />}
          {teamRegistration && (registration.url ? (
            <a className="event-action" href={registration.url}>Register your team <span aria-hidden="true">↗</span></a>
          ) : (
            <p className="event-registration-note">Team registration link coming soon</p>
          ))}
        </div>
      </div>
    </article>
  );
}
