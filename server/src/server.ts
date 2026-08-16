import 'dotenv/config';
import dns from 'node:dns';
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch {
  // Ignore DNS config error if not permitted
}
import express, { Request, Response, NextFunction } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import authRoutes from './routes/authRoutes';
import memberRoutes from './routes/memberRoutes';
import eventsRoutes from './routes/eventsRoutes';
import dashboardRoutes from './routes/dashboardRoutes';
import settingsRoutes from './routes/settingsRoutes';
import joinRoutes from './routes/joinRoutes';
import siteDataRoutes from './routes/siteDataRoutes';
import mediaRoutes from './routes/mediaRoutes';
import badgeRoutes from './routes/badgeRoutes';
import tickerRoutes from './routes/tickerRoutes';

const app = express();
mongoose.set('bufferCommands', false);

function mongoStateLabel(): string {
  const states: Record<number, string> = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return states[mongoose.connection.readyState] ?? 'unknown';
}

// ── Security Headers ──────────────────────────────────
app.use(helmet());

// ── Rate Limiting ─────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Relaxed limit for development and light production use
  message: { message: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    // Allow health checks and local development tooling to bypass the limiter
    return req.path === '/api/health' || process.env.NODE_ENV !== 'production';
  },
});
app.use('/api/', globalLimiter);

// ── CORS ──────────────────────────────────────────────
const configuredOrigins = [
  ...(process.env.CORS_ORIGIN || '').split(',').map(o => o.trim()),
  ...(process.env.FRONT_URL || '').split(',').map(o => o.trim()),
].filter(Boolean);

const devOriginPattern = /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/;
const privateNetPattern = /^https?:\/\/(10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)(:\d+)?$/;

const corsOptions: cors.CorsOptions = {
  origin(origin, cb) {
    const isProd = process.env.NODE_ENV === 'production';
    if (
      !origin || origin === 'null' ||
      configuredOrigins.length === 0 ||
      configuredOrigins.includes(origin) ||
      (!isProd && devOriginPattern.test(origin)) ||
      (!isProd && privateNetPattern.test(origin))
    ) return cb(null, true);
    cb(null, false);
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

// ── Body parsing ──────────────────────────────────────
import galleryRoutes from './routes/galleryRoutes';

// High limit (50mb) for photo and media base64 uploads across API routes
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

import blogRoutes from './routes/blogRoutes';

// ── Routes ────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/join-requests', joinRoutes);
app.use('/api/site-data', siteDataRoutes);
app.use('/api/media', mediaRoutes);
app.use('/api/badges', badgeRoutes);
app.use('/api/tickers', tickerRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/blogs', blogRoutes);


// ── Health ────────────────────────────────────────────
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    mongo: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    mongoReadyState: mongoose.connection.readyState,
    version: '2.0',
  });
});

// ── 404 Handler ───────────────────────────────────────
app.use('/api', (_req: Request, res: Response) => {
  res.status(404).json({ message: 'API Route Not Found' });
});

// ── Global error handler ──────────────────────────────
app.use((
  err: Error & { status?: number; statusCode?: number; type?: string },
  req: Request, res: Response, _next: NextFunction
) => {
  if (!req.path.startsWith('/api')) { _next(err); return; }
  const status = err.status ?? err.statusCode ??
    (err.type === 'entity.too.large' ? 413 : 500);
  res.status(status).json({
    message: status === 413
      ? 'Request too large. Use a smaller image.'
      : (err.message || 'Server error'),
  });
});

// ── MongoDB ───────────────────────────────────────────
const mongoUri = process.env.MONGO_URI;
const mongoOptions = { serverSelectionTimeoutMS: 10000 };

async function connectMongo() {
  if (!mongoUri) {
    console.warn('⚠️   MONGO_URI not set.');
    return;
  }

  try {
    await mongoose.connect(mongoUri, mongoOptions);
    console.log('✅  MongoDB connected');
  } catch (err) {
    console.error('MongoDB error:', (err as Error).message);
    console.error('MongoDB stack:', (err as Error).stack);
  }
}

// Log mongoose connection events for debugging
mongoose.connection.on('connected', () => console.log('Mongoose event: connected'));
mongoose.connection.on('error', (err) => console.error('Mongoose event error:', (err as Error).message));
mongoose.connection.on('disconnected', () => console.warn('Mongoose event: disconnected'));
mongoose.connection.on('reconnected', () => console.log('Mongoose event: reconnected'));

// ── Start ─────────────────────────────────────────────
const PORT = Number(process.env.PORT) || 5000;
async function startServer() {
  app.listen(PORT, () =>
    console.log(`🚀  Server running on http://localhost:${PORT}`)
  );
}

connectMongo()
  .then(() => {
    console.log('Mongo ready state:', mongoose.connection.readyState);
    startServer();
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
    startServer();
  });

export default app;
