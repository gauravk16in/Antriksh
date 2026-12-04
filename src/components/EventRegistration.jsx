import { useId, useRef, useState } from 'react';
import { registrationFields, registrationYears } from '../data/registration.js';
import './event-registration.css';

export default function EventRegistration({ event }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [pending, setPending] = useState(false);
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState('');

  async function submitRegistration(submission) {
    submission.preventDefault();
    if (pending || registered) return;

    const form = submission.currentTarget;
    const details = Object.fromEntries(new FormData(form));
    setPending(true);
    setError('');
    try {
      const response = await fetch(`/api/events/${encodeURIComponent(event.id)}/registrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(details),
      });
      const result = await response.json();
      if (!response.ok || !result.registered) {
        setError(result.message || 'Registration could not be saved. Please try again.');
        return;
      }
      form.reset();
      setRegistered(true);
    } catch {
      setError('Could not reach the registration server. Please try again.');
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button className="event-register-button" type="button" aria-haspopup="dialog" onClick={() => dialogRef.current.showModal()}>
        Register for this event <span aria-hidden="true">↗</span>
      </button>
      <dialog
        className="event-registration-dialog"
        aria-labelledby={titleId}
        ref={dialogRef}
        onKeyDown={key => { if (key.key === 'Escape') key.stopPropagation(); }}
      >
        <div className="event-registration-header">
          <div>
            <p className="registration-kicker">Event registration</p>
            <h2 id={titleId}>{event.title}</h2>
            <p className="registration-date">{event.date} · {event.location}</p>
          </div>
          <button className="event-registration-close" type="button" onClick={() => dialogRef.current.close()} aria-label="Close registration">×</button>
        </div>
        <div role="status">
          {registered && <p className="registration-success">You’re registered for {event.title}.</p>}
        </div>
        {!registered && (
          <form className="event-registration-form" onSubmit={submitRegistration} aria-busy={pending}>
            <fieldset disabled={pending}>
              {registrationFields.map(({ name, label, maxLength, autoComplete }) => (
                <label key={name} className={`registration-field registration-field-${name}`}>
                  <span>{label}</span>
                  <input name={name} maxLength={maxLength} autoComplete={autoComplete || 'off'} required />
                </label>
              ))}
              <label className="registration-field">
                <span>Year</span>
                <select name="year" defaultValue="" required>
                  <option value="" disabled>Select your year</option>
                  {registrationYears.map(year => <option key={year} value={year}>Year {year}</option>)}
                </select>
              </label>
            </fieldset>
            {error && <p className="registration-error" role="alert">{error}</p>}
            <button className="event-register-button" type="submit" disabled={pending}>
              {pending ? 'Submitting…' : 'Submit registration'} <span aria-hidden="true">↗</span>
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}
