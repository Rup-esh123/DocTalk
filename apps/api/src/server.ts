import app from './app';
import { config } from './config';

const server = app.listen(config.port, () => {
  console.log(`DocTalk Healthcare Backend API running on port ${config.port} in ${config.env} mode.`);
  console.log(`Health check: http://localhost:${config.port}/api/v1/health`);
});

process.on('SIGTERM', () => {
  server.close(() => {
    console.log('DocTalk server gracefully terminated.');
  });
});
