const path = require('path');
const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const mongoose = require('mongoose');
const inquiryRoutes = require('./routes/inquiries');
const { SERVICES, TIMELINES, BUDGETS } = require('./data/options');

const app = express();
app.set('trust proxy', 1); // behind Render's proxy, needed for correct client IPs

app.use(cors({ origin: (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',') }));
app.use(express.json({ limit: '20kb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});
app.get('/api/options', (req, res) => res.json({ services: SERVICES, timelines: TIMELINES, budgets: BUDGETS }));
app.use('/api', inquiryRoutes);
app.use('/api', (req, res) => res.status(404).json({ message: 'Not found.' }));

// In production the same server also serves the built React app.
if (process.env.NODE_ENV === 'production') {
  const dist = path.join(__dirname, '../../client/dist');
  app.use(express.static(dist));
  app.get(/^\/(?!api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')));
}

// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Request body is not valid JSON.' });
  }
  console.error(err);
  res.status(500).json({ message: 'Something went wrong on our side. Please try again.' });
});

module.exports = app;
