import { useEffect, useRef } from 'react';
import { importLibrary, setOptions } from '@googlemaps/js-api-loader';
import { categories, markers } from '../data/db.js';

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
const mapId = import.meta.env.VITE_GOOGLE_MAP_ID || 'DEMO_MAP_ID';
let librariesPromise;
function loadGoogleMaps() {
  if (!librariesPromise) {
    setOptions({ key: apiKey, v: 'weekly' });
    librariesPromise = Promise.all([
      importLibrary('maps'),
      importLibrary('marker'),
      importLibrary('core'),
    ]);
  }
  return librariesPromise;
}

const markerColors = {
  events: { background: '#7ccbec', borderColor: '#071a32' },
  projects: { background: '#8fd5a5', borderColor: '#071a32' },
  crew: { background: '#f29a8c', borderColor: '#071a32' },
  gallery: { background: '#ffd978', borderColor: '#071a32' },
};

export default function GoogleTrackerMap({ activeCategory, selected, onSelect, zoom, onZoomChange, onError }) {
  const canvasRef = useRef(null);
  const mapRef = useRef(null);
  const pinsRef = useRef([]);
  const selectRef = useRef(onSelect);
  const categoryRef = useRef(activeCategory);
  selectRef.current = onSelect;
  categoryRef.current = activeCategory;

  useEffect(() => {
    let cancelled = false;
    loadGoogleMaps().then(([{ Map }, { AdvancedMarkerElement, PinElement }, { ColorScheme }]) => {
      if (cancelled || !canvasRef.current) return;
      const map = new Map(canvasRef.current, {
        center: { lat: 12.9, lng: 77.5 },
        zoom: 11,
        mapId,
        colorScheme: ColorScheme.DARK,
        disableDefaultUI: true,
        gestureHandling: 'greedy',
        clickableIcons: false,
      });
      mapRef.current = map;
      pinsRef.current = markers.filter(item => item.coordinates).map(item => {
        const colors = markerColors[item.category];
        const glyph = categories.find(category => category.id === item.category)?.symbol;
        const pin = new PinElement({ ...colors, glyph, glyphColor: '#071a32', scale: 1.35 });
        pin.element.style.opacity = categoryRef.current && categoryRef.current !== item.category ? '0.3' : '1';
        const marker = new AdvancedMarkerElement({ map, position: item.coordinates, title: item.title, content: pin.element, gmpClickable: true });
        marker.addListener('click', () => selectRef.current(item.id));
        return { category: item.category, marker, pin };
      });
    }).catch(error => { if (!cancelled) { console.error('Google Maps failed to load:', error); onError(); } });
    return () => { cancelled = true; pinsRef.current.forEach(({ marker }) => { marker.map = null; }); pinsRef.current = []; mapRef.current = null; };
  }, [onError]);

  useEffect(() => {
    for (const { pin, category } of pinsRef.current) {
      pin.element.style.opacity = activeCategory && activeCategory !== category ? '0.3' : '1';
    }
  }, [activeCategory]);
  useEffect(() => { if (mapRef.current) mapRef.current.setZoom(11 + Math.round((zoom - 1) * 10)); }, [zoom]);
  useEffect(() => { const item = markers.find(marker => marker.id === selected); if (item?.coordinates && mapRef.current) mapRef.current.panTo(item.coordinates); }, [selected]);

  return <div className="map-viewport google-map-viewport" aria-label="Google Maps Antariksh activity map"><div className="google-map-canvas" ref={canvasRef}/><div className="map-radar" aria-hidden="true"><i/><i/><i/><i/></div><div className="map-controls"><button type="button" onClick={() => onZoomChange(Math.max(.8, +(zoom - .1).toFixed(1)))} aria-label="Zoom out">−</button><button type="button" onClick={() => onZoomChange(Math.min(1.5, +(zoom + .1).toFixed(1)))} aria-label="Zoom in">+</button><button type="button" onClick={() => { mapRef.current?.panTo({ lat: 12.9, lng: 77.5 }); onZoomChange(1); }} aria-label="Reset map">◎</button></div></div>;
}
