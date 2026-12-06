import { useEffect, useState } from 'react';

export default function useEventScroll(sectionRef, stageRef, viewportRef, eventCount) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const lastIndex = Math.max(eventCount - 1, 0);
    let frame = 0;

    function draw() {
      frame = 0;
      const travel = section.offsetHeight - stage.offsetHeight;
      const pinned = travel > 0;
      const rawPosition = pinned
        ? -section.getBoundingClientRect().top / travel * lastIndex
        : viewport.scrollLeft / Math.max(viewport.clientWidth, 1);
      let position = Math.min(lastIndex, Math.max(0, rawPosition));
      if (pinned) {
        const slide = Math.floor(position);
        // Leave room at either end of the scroll for a fully settled scene.
        const fraction = Math.min(1, Math.max(0, (position - slide - 0.12) / 0.76));
        position = slide + fraction * fraction * (3 - 2 * fraction);
      }
      stage.style.setProperty('--event-position', position);
      setActiveIndex(Math.round(position));
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }

    if (window.location.hash === '#events') section.scrollIntoView({ behavior: 'instant' });
    draw();
    window.addEventListener('scroll', schedule, { passive: true });
    viewport.addEventListener('scroll', schedule, { passive: true });
    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(section);
    resizeObserver.observe(viewport);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      viewport.removeEventListener('scroll', schedule);
      resizeObserver.disconnect();
    };
  }, [sectionRef, stageRef, viewportRef, eventCount]);

  function goToEvent(index) {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const travel = section.offsetHeight - stageRef.current.offsetHeight;
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

    if (travel > 0) {
      const top = window.scrollY + section.getBoundingClientRect().top;
      window.scrollTo({ top: top + travel * index / Math.max(eventCount - 1, 1), behavior });
    } else {
      viewport.scrollTo({ left: viewport.clientWidth * index, behavior });
    }
  }

  return { activeIndex, goToEvent };
}
