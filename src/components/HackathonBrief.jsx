import { useEffect, useState } from 'react';

export default function HackathonBrief({ message }) {
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
      setVisibleLength(message.length);
      return;
    }

    let length = 0;
    const typing = window.setInterval(() => {
      length = Math.min(length + 2, message.length);
      setVisibleLength(length);
      if (length === message.length) window.clearInterval(typing);
    }, 32);

    return () => window.clearInterval(typing);
  }, [message]);

  return (
    <p className="hackathon-message">
      <span className="hackathon-message-copy">{message}</span>
      <span className="hackathon-message-animation" aria-hidden="true">
        <span className="hackathon-typed-text">{message.slice(0, visibleLength)}</span>
        <span className="hackathon-untyped-text">{message.slice(visibleLength)}</span>
      </span>
    </p>
  );
}
