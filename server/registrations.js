import { closeSync, mkdirSync, openSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { events } from '../src/data/db.js';
import { registrationFields, registrationYears } from '../src/data/registration.js';

const defaultPath = fileURLToPath(new URL('../.registrations/events.sqlite', import.meta.url));
export const registrationDbPath = resolve(process.env.REGISTRATION_DB_PATH || defaultPath);

function prepareInsert() {
  mkdirSync(dirname(registrationDbPath), { recursive: true, mode: 0o700 });
  closeSync(openSync(registrationDbPath, 'a', 0o600));
  const db = new DatabaseSync(registrationDbPath);
  db.exec(`
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS event_registrations (
      event_id TEXT NOT NULL,
      name TEXT NOT NULL,
      usn TEXT NOT NULL,
      branch TEXT NOT NULL,
      college TEXT NOT NULL,
      year INTEGER NOT NULL CHECK (year BETWEEN 1 AND 5),
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (event_id, usn)
    );
  `);

  return {
    statement: db.prepare(`
      INSERT INTO event_registrations (event_id, name, usn, branch, college, year)
      VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(event_id, usn) DO NOTHING;
    `),
    close: () => db.close(),
  };
}

export function createRegistrationApi() {
  const api = express();
  let storage;
  api.disable('x-powered-by');
  api.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });

  api.post('/:eventId/registrations', express.json({ limit: '4kb' }), (req, res) => {
    const event = events.find(({ id }) => id === req.params.eventId);
    if (!event) return res.status(404).json({ message: 'This event is unavailable.' });
    if (event.registration?.method !== 'individual') {
      return res.status(409).json({ message: 'Individual registration is unavailable for this event.' });
    }
    if (!req.is('application/json')) return res.status(415).json({ message: 'Please submit the registration form.' });

    const values = {};
    for (const { name, label, maxLength } of registrationFields) {
      const submitted = req.body?.[name];
      const value = typeof submitted === 'string' ? submitted.trim() : '';
      if (!value || value.length > maxLength || /[\p{Cc}]/u.test(value)) {
        return res.status(422).json({ message: `Enter a valid ${label.toLowerCase()}.` });
      }
      values[name] = value;
    }
    if (!/^[A-Z0-9][A-Z0-9./_-]*$/i.test(values.usn)) {
      return res.status(422).json({ message: 'Enter a valid USN without spaces.' });
    }
    if (!registrationYears.includes(req.body.year)) {
      return res.status(422).json({ message: 'Select your year of study.' });
    }

    storage ??= prepareInsert();
    const result = storage.statement.run(
      event.id, values.name, values.usn.toUpperCase(), values.branch, values.college, Number(req.body.year),
    );
    if (result.changes === 0) {
      return res.status(409).json({ message: 'That USN is already registered for this event.' });
    }
    return res.status(201).json({ registered: true });
  });

  api.use((_req, res) => res.status(404).json({ message: 'Registration endpoint not found.' }));
  api.use((error, _req, res, _next) => {
    if (error.type === 'entity.too.large') return res.status(413).json({ message: 'The registration is too long.' });
    if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'The registration could not be read.' });
    console.error('Registration write failed.', error.code);
    return res.status(500).json({ message: 'Registration could not be saved. Please try again.' });
  });

  return { api, close: () => storage?.close() };
}
