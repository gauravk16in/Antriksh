import { defineConfig } from 'vite';
import { createRegistrationApi, registrationDbPath } from './server/registrations.js';

function installRegistrationApi(server) {
  const { api, close } = createRegistrationApi();
  server.middlewares.use('/api/events', api);
  server.httpServer?.once('close', close);
}

export default defineConfig({
  esbuild: {
    jsx: 'automatic',
  },
  server: {
    fs: {
      deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/.registrations/**', `${registrationDbPath}*`],
    },
  },
  plugins: [{
    name: 'event-registrations',
    configureServer: installRegistrationApi,
    configurePreviewServer: installRegistrationApi,
  }],
});
