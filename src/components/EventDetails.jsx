import { useId, useRef, useState } from 'react';
import HackathonBrief from './HackathonBrief.jsx';
import './event-dialog.css';
import './hackathon-details.css';

export default function EventDetails({ event }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const { briefing, registration } = event;
  const step = briefing[activeIndex];
  const panelId = `${titleId}-panel`;
  const activeTabId = `${titleId}-${step.id}`;
  const facts = step.id === 'overview' && event.teamSize
    ? [{ label: 'Team', value: event.teamSize }, ...step.facts]
    : step.facts;

  function openDetails() {
    dialogRef.current.showModal();
    setOpen(true);
  }

  function resetDetails() {
    setOpen(false);
    setActiveIndex(0);
  }

  function handleTabKey(keyEvent) {
    const lastIndex = briefing.length - 1;
    const destinations = {
      ArrowLeft: (activeIndex + lastIndex) % briefing.length,
      ArrowRight: (activeIndex + 1) % briefing.length,
      Home: 0,
      End: lastIndex,
    };
    const nextIndex = destinations[keyEvent.key];
    if (typeof nextIndex !== 'number') return;

    keyEvent.preventDefault();
    setActiveIndex(nextIndex);
    keyEvent.currentTarget.querySelectorAll('[role="tab"]')[nextIndex].focus();
  }

  return (
    <>
      <button className="event-action hackathon-trigger" type="button" aria-haspopup="dialog" onClick={openDetails}>
        View hackathon details <span aria-hidden="true">↗</span>
      </button>
      <dialog className="event-dialog hackathon-dialog" ref={dialogRef} aria-labelledby={titleId} onClose={resetDetails}>
        <div className="hackathon-scene">
          <button className="hackathon-back" type="button" onClick={() => dialogRef.current.close()}>
            <span aria-hidden="true">←</span> Back to events
          </button>

          <div className="hackathon-tabs" role="tablist" aria-label="Hackathon details sections" onKeyDown={handleTabKey}>
            {briefing.map(({ id, label }, index) => (
              <button
                id={`${titleId}-${id}`}
                key={id}
                role="tab"
                type="button"
                aria-selected={activeIndex === index}
                aria-controls={panelId}
                tabIndex={activeIndex === index ? 0 : -1}
                onClick={() => setActiveIndex(index)}
              >
                {label}
              </button>
            ))}
          </div>

          <div id={panelId} className="hackathon-layout" role="tabpanel" aria-labelledby={activeTabId} tabIndex={0}>
            <div className="hackathon-center">
              <h2 id={titleId}>Hackathon Details</h2>
              <img className="hackathon-astronaut" src="/assets/hackathon-astronaut.webp" alt="" width="900" height="600" loading="lazy" decoding="async" />
            </div>

            <section className="hackathon-panel hackathon-challenge">
              <h3>{step.heading}</h3>
              <div className="hackathon-panel-content">
                {step.id === 'overview' && <p className="hackathon-theme">{event.theme}</p>}
                {open && <HackathonBrief key={step.id} message={step.message} />}
              </div>
            </section>

            <section className="hackathon-panel hackathon-facts">
              <h3>{step.factsHeading}</h3>
              <div className="hackathon-panel-content">
                <dl>
                  {facts.map(({ label, value }) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
                {step.id === 'registration' && (registration?.url ? (
                  <a className="event-action hackathon-registration" href={registration.url}>
                    Register your team <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <p className="hackathon-registration">Team registration link coming soon</p>
                ))}
              </div>
            </section>
          </div>
        </div>
      </dialog>
    </>
  );
}
