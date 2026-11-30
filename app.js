const express = require('express');
const client = require('prom-client');

const app = express();
app.disable('x-powered-by');

const VERSION = process.env.APP_VERSION || 'dev';

// Compteur Prometheus : une ligne par chemin et par code HTTP
const requests = new client.Counter({
  name: 'http_requests_total',
  help: 'Nombre de requetes HTTP',
  labelNames: ['path', 'status'],
});

app.use((req, res, next) => {
  res.on('finish', () => {
    if (req.path !== '/metrics') {
      requests.labels(req.path, String(res.statusCode)).inc();
    }
  });
  next();
});

app.get('/', (req, res) => {
  res.json({ app: 'ccdad', version: VERSION, message: 'Bienvenue sur app-ccdad' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/items', (req, res) => {
  res.status(500).json({ error: 'source de donnees indisponible' });
});
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.send(await client.register.metrics());
});

module.exports = app;
