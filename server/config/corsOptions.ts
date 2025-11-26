import { allowedOrigins } from './allowedOrigins';

// Development configuration
export const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    if (!origin || allowedOrigins.indexOf(origin) !== -1) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

// Production configuration
// export const corsOptions = {
//   origin: '*',
//   credentials: true,
//   optionsSuccessStatus: 200,
// };
