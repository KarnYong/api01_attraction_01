const express = require('express');
const cors = require('cors');
require('dotenv').config();

const attractionsRouter = require('./routes/attractions');

const app = express();

// Middleware
app.use(cors()); // allow all origins
app.use(express.json());

// Routes
app.use('/api/attractions', attractionsRouter);

// Error handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server only in non-production
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3333;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

// Export app for serverless (Vercel)
module.exports = app;