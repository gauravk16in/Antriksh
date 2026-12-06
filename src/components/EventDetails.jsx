import EventDialog from './EventDialog.jsx';

export default function EventDetails({ event }) {
  return (
    <EventDialog
      event={event}
      label="Event details"
      buttonLabel="View hackathon details"
      closeLabel="Close event details"
      className="event-guide"
    >
      <div className="event-guide-content">
        {event.details.map((section, index) => (
          <details key={section.title} className="event-guide-section" open={index === 0 || undefined}>
            <summary>{section.title}</summary>
            <div className="event-guide-body">
              <p>{section.description}</p>
              {section.items && (
                <ul>
                  {section.items.map(({ title, description }) => (
                    <li key={title}><strong>{title}</strong><span>{description}</span></li>
                  ))}
                </ul>
              )}
            </div>
          </details>
        ))}
      </div>
    </EventDialog>
  );
}
