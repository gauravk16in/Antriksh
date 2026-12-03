import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const TrackerShell = lazy(() => import('../TrackerShell.jsx'));

export default function LandingEvents() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { rootMargin: '150px' });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="events" className="landing-events" aria-label="Events tracker" tabIndex={-1} ref={sectionRef}>
      {visible && (
        <Suspense fallback={<p className="landing-events-loading" role="status">Loading events…</p>}>
          <TrackerShell embedded />
        </Suspense>
      )}
    </section>
  );
}
