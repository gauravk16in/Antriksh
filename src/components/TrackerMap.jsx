import { Fragment, useCallback, useState } from 'react';
import { geoEquirectangular, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import atlas from 'world-atlas/countries-110m.json';
import { markers } from '../data/db.js';
import PixelIcon from './PixelIcon.jsx';
import GoogleTrackerMap from './GoogleTrackerMap.jsx';
const projection = geoEquirectangular().fitSize([1000, 500], feature(atlas, atlas.objects.land));
const path = geoPath(projection);
const countries = feature(atlas, atlas.objects.countries).features;
export default function TrackerMap({ activeCategory, selected, onSelect, zoom, onZoomChange }) {
  const [googleFailed, setGoogleFailed] = useState(false);
  const handleError = useCallback(() => setGoogleFailed(true), []);
  if (import.meta.env.VITE_GOOGLE_MAPS_API_KEY && !googleFailed) {
    return <GoogleTrackerMap activeCategory={activeCategory} selected={selected} onSelect={onSelect} zoom={zoom} onZoomChange={onZoomChange} onError={handleError} />;
  }
  return <div className="map-viewport" aria-label="Antariksh interactive map"><div className="map-world" style={{ transform: `scale(${zoom})` }}><div className="map-grid"/><svg className="world-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g>{countries.map((country, index) => <path key={country.id ?? index} d={path(country) ?? ""}/>)}</g></svg><span className="ocean-label ocean-pacific">NORTH<br/>PACIFIC<br/>OCEAN</span><span className="ocean-label ocean-atlantic">NORTH<br/>ATLANTIC<br/>OCEAN</span><span className="ocean-label ocean-indian">INDIAN<br/>OCEAN</span>{markers.map(marker => <Fragment key={marker.id}><span className={`marker-label label-${marker.category} ${activeCategory && activeCategory !== marker.category ? 'dim' : ''}`} style={{ left: `${marker.x}%`, top: `${marker.y}%` }} aria-hidden="true">{marker.title}</span><button type="button" className={`map-marker marker-${marker.category} ${selected === marker.id ? 'selected' : ''} ${activeCategory && activeCategory !== marker.category ? 'dim' : ''}`} style={{ left: `${marker.x}%`, top: `${marker.y}%` }} onClick={() => onSelect(marker.id)} aria-label={`${marker.title}, ${marker.location}`}><PixelIcon name={marker.category} size={26}/></button></Fragment>)}</div><div className="map-radar" aria-hidden="true"><i/><i/><i/><i/></div><div className="map-controls"><button type="button" onClick={() => onZoomChange(Math.max(.85, +(zoom - .1).toFixed(1)))} aria-label="Zoom out">−</button><button type="button" onClick={() => onZoomChange(Math.min(1.45, +(zoom + .1).toFixed(1)))} aria-label="Zoom in">+</button><button type="button" onClick={() => onZoomChange(1)} aria-label="Reset map">◎</button></div><span className="map-attribution">{googleFailed ? "GOOGLE MAPS UNAVAILABLE · SHOWING PREVIEW" : "MAP PREVIEW · ADD API KEY FOR GOOGLE MAPS"}</span></div>;
}
