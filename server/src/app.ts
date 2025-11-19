import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { errors } from 'celebrate';
import env from './config/env';
import apiLimiter from './middleware/rateLimiter';
import routes from './routes';
import errorHandler from './middleware/errorHandler';

const app = express();

const corsOrigins = env.corsOrigins.length > 0 ? env.corsOrigins : [env.clientUrl];

app.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  }),
);
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan(env.isProd ? 'combined' : 'dev'));

app.get('/health', (_req, res) =>
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() }),
);

app.use('/api', apiLimiter, routes);

app.use((_req, res) =>
  res.status(404).json({ success: false, message: 'Route not found' }),
);

app.use(errors());
app.use(errorHandler);

export default app;
