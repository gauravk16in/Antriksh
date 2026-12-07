import { useEffect } from 'react';
import LandingHeader from './landing/LandingHeader.jsx';
import './club-page.css';

export default function ClubPageLayout({ activePage, title, image, children }) {
  useEffect(() => {
    document.title = `${title} — The Space Club`;
  }, [title]);

  return (
    <div className={`club-page ${activePage}-page`} data-page={activePage}>
      <LandingHeader activePage={activePage} />
      <main className="club-page-layout">
        <div className="club-page-copy">
          <h1>{title}</h1>
          {children}
        </div>
        <div className="club-page-art" aria-hidden="true">
          <img src={image} alt="" fetchpriority="high" />
        </div>
      </main>
    </div>
  );
}
