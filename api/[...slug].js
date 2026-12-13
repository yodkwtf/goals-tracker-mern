// Vercel catch-all serverless function.
//
// A file named [...slug].js inside /api handles every /api/* request and routes
// it into the Express app defined in server/handler.js. This is deployment-only
// wiring; it reuses the real app code without modifying it.
module.exports = require('../server/handler');
