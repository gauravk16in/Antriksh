# Antariksh Space Club

A React and JavaScript website for the Antariksh Space Club at RNS Institute of Technology.

## Run

```bash
npm install
npm run dev
```

Use `npm run build` to check the production bundle.

The landing page uses an edited, silent excerpt from [NASA's STS-41B mission highlights](https://plus.nasa.gov/video/sts-41b-mission-highlights/). Scroll controls the clip before the Events showcase. The showcase is also available at `/events`.

Event details and scene color choices live in `src/data/db.js`. The planet and sky palettes are defined in `src/components/landing/events.css`.

## Event registrations

The Antariksh Technical Hackathon uses one Google Form submission per team. Add the published form URL to the event’s `registration.url` in `src/data/db.js` to show the registration link.

Events configured with `registration.method: 'individual'` use the built-in form. The server saves submissions by event and USN, so the same USN can register for different events.

Use Node.js 22.13 or later. `npm run dev` and `npm run preview` include the registration API. To serve the built site with the API, run `npm run build` followed by `npm start`. Set `PORT` to change the default port of 5173.

Registrations are stored in the ignored `.registrations/events.sqlite` file. In deployment, set `REGISTRATION_DB_PATH` to a private path on a persistent volume. Organizers with server access can read the `event_registrations` table directly. The API only accepts submissions and does not publish the roster.
