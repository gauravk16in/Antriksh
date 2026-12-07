import { fileURLToPath } from 'node:url';
import express from 'express';
import { createRegistrationApi } from './registrations.js';

const app = express();
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const index = fileURLToPath(new URL('../dist/index.html', import.meta.url));
const { api, close } = createRegistrationApi();

app.disable('x-powered-by');
app.use('/api/events', api);
app.use(express.static(dist));
app.get(['/', '/about', '/events', '/team'], (_req, res) => res.sendFile(index));

const port = Number(process.env.PORT || 5173);
const server = app.listen(port, () => console.log(`Antariksh is listening on port ${port}.`));
server.once('close', close);
