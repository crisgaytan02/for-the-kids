// ===== Módulo: Arranque =====
import { iniciarServidor } from './app.js';

iniciarServidor({ desarrollo: process.argv.includes('--dev') }).catch((err) => {
  console.error('No se pudo arrancar el servidor:', err);
  process.exit(1);
});
