import { useId, useRef } from 'react';
import './event-dialog.css';

export default function EventDialog({ event, label, buttonLabel, closeLabel, className = '', children }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const metadata = [event.date, event.location].filter(Boolean).join(' · ');

  return (
    <>
      <button className="event-action" type="button" aria-haspopup="dialog" onClick={() => dialogRef.current.showModal()}>
        {buttonLabel}
        <span aria-hidden="true">↗</span>
      </button>
      <dialog className={`event-dialog ${className}`.trim()} aria-labelledby={titleId} ref={dialogRef}>
        <header className="event-dialog-header">
          <div>
            <p className="landing-kicker event-dialog-kicker">{label}</p>
            <h2 id={titleId}>{event.title}</h2>
            {(metadata || event.theme) && <p className="event-dialog-meta">{metadata || event.theme}</p>}
          </div>
          <button className="event-dialog-close" type="button" onClick={() => dialogRef.current.close()} aria-label={closeLabel}>×</button>
        </header>
        {children}
      </dialog>
    </>
  );
}
