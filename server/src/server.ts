import 'dotenv/config';
import dns from 'node:dns';
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch {
  // Ignore DNS config error if not permitted
}
import express, { Request, Response, NextFunction } from 'express';
import zlib from 'node:zlib';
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
import galleryRoutes from './routes/galleryRoutes';
import blogRoutes from './routes/blogRoutes';
import teamBackgroundRoutes from './routes/teamBackgroundRoutes';

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
mongoose.set('bufferCommands', false);

// ── Lightweight Built-in Gzip Compression for JSON/Text Payloads ──
app.use((req: Request, res: Response, next: NextFunction) => {
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const isMediaBinary = req.path.startsWith('/api/media/') || req.path.includes('/image') || req.path.includes('/stream');
  if (!/\bgzip\b/i.test(acceptEncoding) || isMediaBinary) {
    next();
    return;
  }

  const origJson = res.json.bind(res);
  res.json = ((body: unknown) => {
    const raw = JSON.stringify(body);
    if (raw.length < 1024 || res.headersSent) {
      return origJson(body);
    }
    zlib.gzip(Buffer.from(raw, 'utf8'), (err, compressed) => {
      if (err || res.headersSent) {
        if (!res.headersSent) origJson(body);
        return;
      }
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Vary', 'Accept-Encoding');
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Content-Length', String(compressed.length));
      res.send(compressed);
    });
    return res;
  }) as typeof res.json;

  next();
});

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
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}));

// ── Rate Limiting ─────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Relaxed limit for development and light production use
  message: { message: 'Too many requests, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    // Allow health checks and local development tooling to bypass the limiter
    return req.path === '/health' || req.path === '/api/health' || req.path === '/' || process.env.NODE_ENV !== 'production';
  },
});
app.use(globalLimiter);

// ── CORS ──────────────────────────────────────────────
const configuredOrigins = [
  ...(process.env.CORS_ORIGIN || '').split(','),
  ...(process.env.FRONT_URL || '').split(','),
  ...(process.env.CLIENT_URL || '').split(','),
  ...(process.env.PRODUCTION_FRONTEND_URL || '').split(','),
].map(o => o.trim()).filter(Boolean);

const devOriginPattern = /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])(:\d+)?$/;
const privateNetPattern = /^https?:\/\/(10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+)(:\d+)?$/;
const vercelPattern = /^https:\/\/([a-zA-Z0-9_-]+\.)*vercel\.app$/;
const renderPattern = /^https:\/\/([a-zA-Z0-9_-]+\.)*onrender\.com$/;
const customDomainPattern = /^https?:\/\/([a-zA-Z0-9_-]+\.)*(theroboticssociety|trs-sathyabama)\.[a-zA-Z]{2,}(:\d+)?$/;

const corsOptions: cors.CorsOptions = {
  origin(origin, cb) {
    const isProd = process.env.NODE_ENV === 'production';
    if (!origin) return cb(null, true);
    if (origin === 'null') return cb(null, false);

    if (
      configuredOrigins.includes(origin) ||
      vercelPattern.test(origin) ||
      renderPattern.test(origin) ||
      customDomainPattern.test(origin) ||
      (!isProd && (devOriginPattern.test(origin) || privateNetPattern.test(origin)))
    ) {
      return cb(null, true);
    }
    cb(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin'],
  optionsSuccessStatus: 204,
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

// ── Public Read Cache-Control & Safe Default Private Caching ──
app.use('/api', (req: Request, res: Response, next: NextFunction) => {
  const isPrivatePath =
    req.path.startsWith('/auth') ||
    req.path.startsWith('/settings') ||
    req.path.startsWith('/dashboard') ||
    req.path.startsWith('/join-requests') ||
    req.path.startsWith('/join') ||
    req.path.startsWith('/tickers/admin') ||
    req.query.admin === 'true' ||
    Boolean(req.headers.authorization);

  if (req.method === 'GET' && !isPrivatePath) {
    if (!res.getHeader('Cache-Control')) {
      res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=60');
    }
  } else if (req.method !== 'GET' || isPrivatePath) {
    res.setHeader('Cache-Control', 'no-store');
  }
  next();
});

// ── Body parsing ──────────────────────────────────────
// Default 2mb limit globally; allow 25mb only on media/base64 routes
const largeJsonParser = express.json({ limit: '25mb' });
const largeUrlParser = express.urlencoded({ extended: true, limit: '25mb' });
app.use(
  [
    '/api/gallery',
    '/api/galleries',
    '/api/blogs',
    '/api/blog',
    '/api/members',
    '/api/team',
    '/api/site-data',
    '/api/team-background',
    '/api/team/background',
    '/api/team-page-background',
    '/api/teambackground',
    '/api/join-requests',
    '/api/join',
  ],
  largeJsonParser,
  largeUrlParser
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));

// ── Health & Root Endpoints ───────────────────────────
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'TRS API is running',
    status: 'ok',
    version: '2.0',
    timestamp: new Date().toISOString(),
  });
});

app.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    mongo: mongoStateLabel(),
    mongoReadyState: mongoose.connection.readyState,
    version: '2.0',
  });
});

app.get('/api', (_req: Request, res: Response) => {
  res.json({
    message: 'TRS API is running',
    status: 'ok',
    version: '2.0',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    mongo: mongoStateLabel(),
    mongoReadyState: mongoose.connection.readyState,
    version: '2.0',
  });
});

// ── API Routes (with aliases for full compatibility) ──
app.use('/api/auth', authRoutes);

// Team Background (MongoDB GridFS & Config Source of Truth) - mounted before /api/team to avoid route collision
app.use('/api/team-background', teamBackgroundRoutes);
app.use('/api/team/background', teamBackgroundRoutes);
app.use('/api/team-page-background', teamBackgroundRoutes);
app.use('/api/teambackground', teamBackgroundRoutes);

// Members & Team
app.use('/api/members', memberRoutes);
app.use('/api/team', memberRoutes);

// Events
app.use('/api/events', eventsRoutes);

// Dashboard
app.use('/api/dashboard', dashboardRoutes);

// Settings
app.use('/api/settings', settingsRoutes);

// Join Requests
app.use('/api/join-requests', joinRoutes);
app.use('/api/join', joinRoutes);

// Site Data
app.use('/api/site-data', siteDataRoutes);

// Media
app.use('/api/media', mediaRoutes);

// Badges
app.use('/api/badges', badgeRoutes);

// Tickers
app.use('/api/tickers', tickerRoutes);

// Gallery
app.use('/api/gallery', galleryRoutes);
app.use('/api/galleries', galleryRoutes);

// Blogs
app.use('/api/blogs', blogRoutes);
app.use('/api/blog', blogRoutes);

// ── 404 Handler ───────────────────────────────────────
app.use((_req: Request, res: Response) => {
  res.status(404).json({ message: 'API route not found' });
});

// ── Global Error Handler ──────────────────────────────
app.use((
  err: Error & { status?: number; statusCode?: number; type?: string },
  _req: Request, res: Response, _next: NextFunction
) => {
  const status = err.status ?? err.statusCode ??
    (err.type === 'entity.too.large' ? 413 : 500);
  const isProd = process.env.NODE_ENV === 'production';
  if (status >= 500) {
    console.error('Unhandled server error:', err.message);
  }
  res.status(status).json({
    message: status === 413
      ? 'Request too large. Use a smaller image.'
      : status >= 500 && isProd
        ? 'Internal server error'
        : (err.message || 'Server error'),
  });
});

// ── MongoDB ───────────────────────────────────────────
const mongoUri = process.env.MONGO_URI;
const mongoOptions = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 30000,
  maxPoolSize: 25,
  minPoolSize: 2,
};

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
  const httpServer = app.listen(PORT, () =>
    console.log(`🚀  Server running on http://localhost:${PORT}`)
  );
  httpServer.keepAliveTimeout = 65000;
  httpServer.headersTimeout = 66000;

  const shutdown = (signal: string) => {
    console.log(`Received ${signal}; shutting down gracefully...`);
    httpServer.close(() => {
      mongoose.connection.close(false).finally(() => process.exit(0));
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.once('SIGTERM', () => shutdown('SIGTERM'));
  process.once('SIGINT', () => shutdown('SIGINT'));
}

if (require.main === module) {
  connectMongo()
    .then(() => {
      console.log('Mongo ready state:', mongoose.connection.readyState);
      startServer();
    })
    .catch((err) => {
      console.error('Failed to connect to MongoDB:', err);
      startServer();
    });
}

export default app;
