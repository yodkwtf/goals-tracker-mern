const express = require('express');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');
require('colors');
const { errorHandler } = require('./middleware/errorMiddleware');

const port = process.env.PORT || 5000;

connectDB().catch((err) => console.error('DB connection error:', err));

const app = express();

//# MIDDLEWARES
// parser for raw json
app.use(express.json());
// parser for url encoded data
app.use(express.urlencoded({ extended: true }));

// # API ROUTES
app.use('/api/goals', require('./routes/goalRoutes'));
app.use('/api/users', require('./routes/userRoutes'));

// # STATIC FILES
if (process.env.NODE_ENV === 'production') {
  // provide the path to build folder
  app.use(express.static(path.join(__dirname, '../client/build')));

  // get routes (index.html)
  app.get('*', (req, res) =>
    res.sendFile(
      path.resolve(__dirname, '../', 'client', 'build', 'index.html')
    )
  );
} else {
  app.get('/', (req, res) => res.send('Please set to production...'));
}

// override default error handler
app.use(errorHandler);

// Only start a listening server when run directly (local dev or a traditional host)
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}

module.exports = app;
