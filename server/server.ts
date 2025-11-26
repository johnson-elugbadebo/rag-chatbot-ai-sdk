import dotenv from 'dotenv';

import path from 'path';
import { fileURLToPath } from 'url';

// Load environment variables FIRST
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load server/.env.local
dotenv.config({ path: path.resolve(__dirname, '.env.local') });

import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { corsOptions } from './config/corsOptions';

import { Server } from 'http';
import errorHandlerMiddleware from './middleware/error-handler';

// Import Routes
import chatRouter from './routes/chat-Route';
import pdfRouter from './routes/pdf-Route';

// import completionRouter from './routes/completion-Route';
// import streamRouter from './routes/stream-Route';

// import dataRouter from './routes/structured-data-Route';
// import arrayRouter from './routes/structured-array-Route';
// import enumRouter from './routes/structured-enum-Route';
// import imageRouter from './routes/generate-image-Route';
// import transcribeAudioRouter from './routes/transcribe-audio-Route';
// import speechRouter from './routes/generate-speech-Route';
// import toolsRouter from './routes/chat-tools-Route';
// import reasoningRouter from './routes/chat-reasoning-Route';

const app = express();
const PORT = process.env.PORT || 5000;

// When you create the server, store the reference
let server: Server | undefined;

// Test database connection on startup
// import { db } from './config/db-config';
// db.execute(sql`SELECT 1`)
//   .then(() => console.log('Database connection verified'))
//   .catch(err => {
//     console.error('Database connection failed:', err);
//     process.exit(1);
//   });

// Invoke morgan logger middleware only in dev environment
if (process.env.NODE_ENV !== 'PRODUCTION') {
  app.use(morgan('dev'));
}

// Middleware
// Cross Origin Resource Sharing
app.use(cors(corsOptions));
// Establish Middleware (json), Makes json data available to us in controllers
app.use(express.json());

// Establish Routes
app.use('/api/v1/chat', chatRouter);
app.use('/api/v1/pdf', pdfRouter);
// app.use('/api/v1/completion', completionRouter);
// app.use('/api/v1/stream', streamRouter);

// app.use('/api/v1/reasoning', reasoningRouter);

// app.use('/api/v1/tools', toolsRouter);

// app.use('/api/v1/structured-data', dataRouter);
// app.use('/api/v1/structured-array', arrayRouter);
// app.use('/api/v1/structured-enum', enumRouter);

// app.use('/api/v1/image', imageRouter);
// app.use('/api/v1/audio', transcribeAudioRouter);
//app.use('/api/v1/speech', speechRouter);

// Error Handler Middleware
app.use(errorHandlerMiddleware);

server = app.listen(PORT, error => {
  if (error) {
    console.log('FAILED to START the SERVER:', error);
    process.exit(1);
  }
  console.log(`SERVER is LISTENING on http://localhost:${PORT}`);
});

// Graceful shutdown handling
let isShuttingDown = false;
async function gracefulShutdown(signal: string) {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.log(`${signal} RECEIVED, SHUTTING DOWN GRACEFULLY...`);
  // Stop accepting new requests
  // Set a timeout for force exit
  const forceExit = setTimeout(() => {
    console.error('COULD NOT CLOSE CONNECTIONS IN TIME, FORCEFULLY SHUTTING DOWN...');
    process.exit(1);
  }, 30000);

  try {
    // Close HTTP server if it exists
    if (server) {
      await new Promise(resolve => server.close(resolve));
      console.log('HTTP SERVER CLOSED...');
    }
    // Close database connection
    // await mongoose.connection.close();
    // console.log('DATABASE CONNECTION CLOSED...');

    // Close any other connections (Redis, etc.)
    console.log('GRACEFUL SHUTDOWN COMPLETE...');

    // Clear the timeout and exit gracefully
    clearTimeout(forceExit);
    process.exit(0);
  } catch (error) {
    console.error('ERROR DURING SHUTDOWN:', error);
    process.exit(1);
  }
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
