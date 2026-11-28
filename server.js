const app = require('./app');

const PORT = process.env.PORT || 8080;

const server = app.listen(PORT, () => {
  console.log(`app-ccdad ecoute sur le port ${PORT}`);
});

// Kubernetes envoie SIGTERM avant d'arreter un pod : on ferme proprement
process.on('SIGTERM', () => {
  server.close(() => process.exit(0));
});
