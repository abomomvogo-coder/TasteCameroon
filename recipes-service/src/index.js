require('dotenv').config();
const express = require('express');
const cors = require('cors');
const client = require('prom-client');
const recipesRouter = require('./routes/recipes');
const regionsRouter = require('./routes/regions');

const app = express();
app.use(cors());
app.use(express.json());

// --- Prometheus metrics setup ---
const register = new client.Registry();
client.collectDefaultMetrics({ register }); // CPU, memory, event loop, etc.

const httpRequestDuration = new client.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5],
});
const httpRequestsTotal = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code'],
});
register.registerMetric(httpRequestDuration);
register.registerMetric(httpRequestsTotal);

app.use((req, res, next) => {
  const end = httpRequestDuration.startTimer();
  res.on('finish', () => {
    const route = req.route ? req.route.path : req.path;
    const labels = { method: req.method, route, status_code: res.statusCode };
    end(labels);
    httpRequestsTotal.inc(labels);
  });
  next();
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'recipes-service' }));

app.use('/recipes', recipesRouter);
app.use('/regions', regionsRouter);

const PORT = process.env.PORT || 4001;
if (require.main && require.main.filename === __filename) {
  app.listen(PORT, () => console.log(`recipes-service listening on port ${PORT}`));
}

module.exports = app;