const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const http = require('http');
const socketIO = require('socket.io');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIO(server, {
  cors: {
    origin: process.env.CORS_ORIGIN?.split(',') || '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes (to be implemented)
app.use('/api/v1/auth', require('../routes/auth'));
app.use('/api/v1/games', require('../routes/games'));
app.use('/api/v1/words', require('../routes/words'));
app.use('/api/v1/friends', require('../routes/friends'));
app.use('/api/v1/leaderboard', require('../routes/leaderboard'));

// WebSocket setup (to be implemented)
require('../socket')(io);

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_ERROR',
      message: err.message || 'An error occurred'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: 'NOT_FOUND',
      message: 'Endpoint not found'
    }
  });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  // Only log server startup in non-test environments
  if (process.env.NODE_ENV !== 'test') {
    console.log(`
╔════════════════════════════════════════╗
║     Loud2Race Backend Server           ║
║     Running on port ${PORT}               ║
║     Environment: ${process.env.NODE_ENV}       ║
╚════════════════════════════════════════╝
    `);
  }
});

module.exports = { app, server, io };
