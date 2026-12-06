# Antariksh Tracker

A React and JavaScript prototype for the Antariksh club activity map. The tracker frame, filters, markers, details panel, intro, and ticker are separate components.

## Run

```bash
npm install
npm run dev
```

Use `npm run build` to check the production bundle.

The landing page uses an edited, silent excerpt from [NASA's STS-41B mission highlights](https://plus.nasa.gov/video/sts-41b-mission-highlights/). Scroll controls the clip before the Events tracker appears.

## Connect Google Maps

1. In Google Cloud, create or select a project and enable **Maps JavaScript API**. A production project needs billing enabled.
2. Create a **website API key** restricted to Maps JavaScript API and to your allowed HTTP referrers. Add `http://localhost:5173/*` for local development and your production domain for deployment.
3. Create a **JavaScript Map ID** in Google Maps Platform. For the intended navy palette, create a dark map style and associate it with that Map ID. `DEMO_MAP_ID` is used only when no Map ID is supplied.
4. Copy `.env.example` to `.env.local` and fill `VITE_GOOGLE_MAPS_API_KEY` and `VITE_GOOGLE_MAP_ID`.
5. Restart `npm run dev`. The page will use Google Maps automatically. If loading fails, the illustrative map remains visible with an error label.

Vite exposes variables prefixed `VITE_` to the browser. Treat the browser key as public and protect it with website and API restrictions. Do not place an unrestricted server key here.

## Content and limitations

- `src/components/GoogleTrackerMap.jsx` loads the Maps JavaScript API and renders advanced markers.
- `src/components/TrackerMap.jsx` supplies the no-key fallback and existing map controls.
- `src/data/db.js` contains placeholder event records and **temporary demo coordinates** near Bengaluru. Replace both with verified event data before launch.
- Event fetching is not connected yet; Google Maps provides the basemap only.

## Event registrations

Open an event marker such as Moonwatch and select **Register for this event**. The server saves submissions by event and USN. The same USN can register for different events.

Use Node.js 22.13 or later. `npm run dev` and `npm run preview` include the registration API. To serve the built site with the API, run `npm run build` followed by `npm start`. Set `PORT` to change the default port of 5173.

Registrations are stored in the ignored `.registrations/events.sqlite` file. In deployment, set `REGISTRATION_DB_PATH` to a private path on a persistent volume. Organizers with server access can read the `event_registrations` table directly. The API only accepts submissions and does not publish the roster.
