// Vercel serverless entry point (deployment adapter).
//
// This file exists ONLY so Vercel can run the Express app as a serverless
// function. It does not change the application: it reuses the exact same routes,
// controllers, models, middleware and db config as server/server.js. The
// original server/server.js is left untouched and still runs the app as a normal
// long-lived server for local development or any traditional host.
const express = require('express');
require('dotenv').config();
require('colors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');

connectDB();

const app = express();

// Defensive path normalization: whichever way the platform forwards the request
// to this function, make sure the path carries its /api prefix so the routes
// below match. (A request that already starts with /api/ is left untouched.)
app.use((req, res, next) => {
  if (req.url !== '/' && !req.url.startsWith('/api/') && !req.url.startsWith('/api?')) {
    req.url = '/api' + (req.url.startsWith('/') ? req.url : '/' + req.url);
  }
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/goals', require('./routes/goalRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

app.use(errorHandler);

// Export the app so Vercel's Node runtime can invoke it as the handler.
// (Static files are served by Vercel's CDN, so no static serving here.)
module.exports = app;
