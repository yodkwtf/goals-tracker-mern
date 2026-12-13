// Vercel serverless entry point (deployment adapter).
//
// This file exists ONLY so Vercel can run the Express app as a serverless
// function. It does not change the application: it reuses the exact same routes,
// controllers, models, middleware and db config as server/server.js. The
// original server/server.js is left untouched and still runs the app as a normal
// long-lived server for local development or any traditional host.
//
// It deliberately lives OUTSIDE an /api directory: a file inside /api would
// trigger Vercel's zero-config function detection and conflict with the explicit
// routing in vercel.json, which serves index.html for /api/* instead of this
// function (HTTP 405 on POST).
const express = require('express');
require('dotenv').config();
require('colors');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');

connectDB();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/goals', require('./routes/goalRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

app.use(errorHandler);

// Export the app so Vercel's Node runtime can invoke it as the handler.
// (Static files are served by Vercel's CDN, so no static serving here.)
module.exports = app;
