import { useEffect, useState } from 'react';
import { categories, markers, tickerMessages } from '../data/db.js';
import { playSound, setSoundEnabled } from '../sound.js';
import Astronaut from './Astronaut.jsx';
import PixelIcon from './PixelIcon.jsx';
import TrackerMap from './TrackerMap.jsx';
import TrackerPanel from './TrackerPanel.jsx';
export default function TrackerShell({ embedded = false }) {
  const Container = embedded ? 'div' : 'main';
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [soundOn, setSoundOn] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [intro, setIntro] = useState(!embedded);
  useEffect(() => { const timer = window.setInterval(() => setTickerIndex(value => (value + 1) % tickerMessages.length), 5500); return () => window.clearInterval(timer); }, []);
  useEffect(() => { const onKey = event => { if (event.key === 'Escape') { setSelected(null); setSelectedCategory(null); setMenuOpen(false); setIntro(false); } }; window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey); }, []);
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!menuOpen) return;

     if (
       !event.target.closest('.tracker-menu') &&
       !event.target.closest('.round-nav')
     ) {
       setMenuOpen(false);
     }
   };

   document.addEventListener('click', handleOutsideClick);

   return () => {
     document.removeEventListener('click', handleOutsideClick);
   };
  }, [menuOpen]);
  useEffect(() => { if (!soundOn) return; const AudioContextClass = window.AudioContext || window.webkitAudioContext; if (!AudioContextClass) return; const context = new AudioContextClass(); const oscillator = context.createOscillator(); const gain = context.createGain(); oscillator.type = 'sine'; oscillator.frequency.value = 84; gain.gain.value = 0.004; oscillator.connect(gain); gain.connect(context.destination); oscillator.start(); context.resume(); return () => { oscillator.stop(); context.close(); }; }, [soundOn]);
    useEffect(() => { setSoundEnabled(soundOn); if (soundOn) playSound('on'); }, [soundOn]);
  useEffect(() => { const kindFor = button => button.matches('.map-marker, .filter-chip, .panel-item') ? 'select' : button.matches('.panel-return, .tracker-panel-heading button') ? 'close' : button.matches('.round-nav, .help-tab') ? 'open' : 'click'; const onClick = event => { const button = event.target.closest('button'); if (!button || button.classList.contains('sound-toggle')) return; playSound(kindFor(button)); }; document.addEventListener('click', onClick); return () => document.removeEventListener('click', onClick); }, []);
  const closePanel = () => { setSelected(null); setSelectedCategory(null); };
  const showCategory = id => { setSelectedCategory(id); setSelected(null); setIntro(false); };
  const openCategory = id => { if (selectedCategory === id && !selected) closePanel(); else showCategory(id); };
  const selectMarker = id => { const marker = markers.find(item => item.id === id); setSelected(id); setSelectedCategory(marker ? marker.category : null); setIntro(false); };
  return <Container className="tracker-page"><section className="tracker-frame" aria-label="Antariksh tracker"><div className="frame-top"><button className="round-nav" type="button" aria-label="Open navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span>☰</span></button><div className="tracker-logo"><small>RNSIT SPACE CLUB</small><strong>ANTARIKSH</strong><em>THE SPACE TRACKER</em></div><button className="help-tab" type="button" onClick={() => setIntro(true)} aria-label="Show map guide">?</button></div><div className="tracker-body"><div className="filter-rail" aria-label="Map filters">{categories.map(category => <button key={category.id} type="button" className={`filter-chip filter-${category.color} ${selectedCategory === category.id ? 'selected' : ''}`} aria-label={`Open ${category.label}`} aria-pressed={selectedCategory === category.id} onClick={() => openCategory(category.id)}><PixelIcon name={category.id}/><b>{category.label}</b></button>)}</div><TrackerMap activeCategory={selectedCategory} selected={selected} onSelect={selectMarker} zoom={zoom} onZoomChange={setZoom}/><TrackerPanel selected={selected} activeCategory={selectedCategory} onSelect={selectMarker} onBack={() => setSelected(null)} onClose={closePanel}/></div><div className="frame-bottom"><Astronaut/><div className="ticker"><span key={tickerIndex}>{tickerMessages[tickerIndex]}</span></div><button className="sound-toggle" type="button" aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'} aria-pressed={soundOn} onClick={() => setSoundOn(value => !value)}>{soundOn ? '◖))' : '◖×'}</button></div>{menuOpen && <nav className="tracker-menu" aria-label="Navigation"><a href="/">HOME</a><button type="button" onClick={() => { closePanel(); setMenuOpen(false); }}>MAP</button><button type="button" onClick={() => { showCategory('events'); setMenuOpen(false); }}>EVENTS</button><button type="button" onClick={() => { showCategory('projects'); setMenuOpen(false); }}>PROJECTS</button><button type="button" onClick={() => { showCategory('crew'); setMenuOpen(false); }}>CREW</button><button type="button" onClick={() => { showCategory('gallery'); setMenuOpen(false); }}>GALLERY</button></nav>}{intro && <div className="tracker-intro" onClick={() => setIntro(false)} role="presentation"><div className="intro-inner"><small>WELCOME TO THE ANTARIKSH TRACKER</small><h1>Explore what’s happening<br/>in our orbit.</h1><p>Select a marker to view club activity. Use the side controls to filter the map.</p><button type="button" onClick={() => setIntro(false)}>START EXPLORING ↗</button></div></div>}</section><footer className="tracker-footer"><div><strong>ANTARIKSH</strong><span>THE SPACE CLUB</span></div><p>RNS INSTITUTE OF TECHNOLOGY</p><small>STUDENTS ✦ SPACE ✦ BIGGER TOMORROWS</small></footer></Container>;
}
