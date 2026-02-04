# Loud2Race Backend Development Guide

## Quick Start

### 1. Install Dependencies
```bash
cd Backend
npm install
```

### 2. Setup Environment
```bash
cp .env.example .env
# Edit .env with your values
```

### 3. Setup Database
```bash
# Create PostgreSQL database
createdb loud2race

# Apply schema
psql loud2race < database/schema.sql

# Seed test data (optional)
npm run seed
```

### 4. Start Server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

Server will start on `http://localhost:3000`

---

## Architecture Overview

### Technology Stack
- **Runtime:** Node.js 16+
- **Framework:** Express.js
- **Database:** PostgreSQL
- **Cache:** Redis
- **Real-time:** Socket.IO (WebSocket)
- **Speech API:** Google Cloud Speech-to-Text / Azure Speech Services
- **Testing:** Jest + Supertest

### Directory Structure
```
Backend/
├── src/
│   ├── server/
│   │   ├── app.js              # Express app setup
│   │   └── server.js           # Server entry point
│   ├── routes/                 # API endpoint definitions
│   │   ├── auth.js            # Authentication endpoints
│   │   ├── games.js           # Game session endpoints
│   │   ├── words.js           # Word management endpoints
│   │   ├── friends.js         # Friend system endpoints
│   │   └── leaderboard.js     # Leaderboard endpoints
│   ├── controllers/           # Business logic (TO CREATE)
│   ├── services/              # Reusable service functions (TO CREATE)
│   ├── middleware/            # Express middleware (TO CREATE)
│   ├── models/                # Database models (TO CREATE)
│   └── utils/                 # Helper utilities (TO CREATE)
├── database/
│   ├── schema.sql            # Database schema
│   ├── migrations/           # Database migrations
│   └── seed.js               # Test data seeding
├── config/
│   ├── database.js           # Database connection config
│   ├── redis.js              # Redis connection config
│   └── speech-api.js         # Speech API configuration
├── tests/                    # Test files
│── package.json
├── .env.example
└── .gitignore
```

---

## API Development Checklist

### Phase 1: Authentication (Days 1-2)
- [ ] Create `authController.js` with login/register logic
- [ ] Create `authMiddleware.js` for JWT verification
- [ ] Hash passwords with bcryptjs
- [ ] Implement refresh token logic
- [ ] Create unit tests for auth routes

**Files to create:**
- `src/controllers/authController.js`
- `src/middleware/auth.js`
- `src/models/userModel.js`

**Expected endpoints working:**
- POST `/api/v1/auth/register`
- POST `/api/v1/auth/login`
- POST `/api/v1/auth/logout`

---

### Phase 2: Game Lobby System (Days 3-4)
- [ ] Create `gameController.js` for room management
- [ ] Create `gameService.js` for game logic
- [ ] Implement room creation and joining
- [ ] Implement player ready status
- [ ] Emit WebSocket events for real-time updates

**Files to create:**
- `src/controllers/gameController.js`
- `src/services/gameService.js`
- `src/models/gameSessionModel.js`
- `src/models/gamePlayerModel.js`

**Expected endpoints working:**
- POST `/api/v1/games/create`
- POST `/api/v1/games/:roomId/join`
- PUT `/api/v1/games/:roomId/ready`
- POST `/api/v1/games/:roomId/start`

---

### Phase 3: Word Management (Days 5-6)
- [ ] Create `wordService.js` for word fetching
- [ ] Load word categories from database or JSON
- [ ] Implement word validation logic
- [ ] Add fuzzy matching for spoken words (optional)

**Files to create:**
- `src/services/wordService.js`
- `src/models/wordModel.js`
- `data/words.json` (word categories in 3 languages)

**Expected endpoints working:**
- GET `/api/v1/words/categories`
- GET `/api/v1/words` (with filters)
- POST `/api/v1/words/validate`

---

### Phase 4: Game Mechanics (Days 7-9)
- [ ] Implement word submission and validation
- [ ] Track player positions and scores
- [ ] Calculate accuracy and response times
- [ ] Implement win conditions (single & multiplayer)
- [ ] Save game results

**Files to create:**
- `src/controllers/gameController.js` (expand)
- `src/services/gameLogicService.js`
- `src/models/gameResultModel.js`

**Expected endpoints working:**
- POST `/api/v1/games/:gameId/submit-word`
- GET `/api/v1/games/:gameId/status`
- POST `/api/v1/games/:gameId/finish`

---

### Phase 5: Real-time Multiplayer (Days 10-12)
- [ ] Implement WebSocket event handlers
- [ ] Sync player positions at 60 Hz
- [ ] Handle disconnections gracefully
- [ ] Implement game state synchronization
- [ ] Test with concurrent players

**Files to expand:**
- `src/socket.js` (implement all event handlers)
- `src/services/multiplayerService.js` (create)

**WebSocket events working:**
- `join-game`
- `game-start`
- `position-update`
- `submit-word`
- `game-finish`
- `disconnect`

---

### Phase 6: Social Features (Days 13-14)
- [ ] Implement friend request system
- [ ] Create friend list management
- [ ] Build leaderboard system
- [ ] Add player statistics tracking

**Files to create:**
- `src/controllers/friendController.js`
- `src/controllers/leaderboardController.js`
- `src/models/friendModel.js`
- `src/models/statisticsModel.js`

**Expected endpoints working:**
- POST `/api/v1/friends/add`
- PUT `/api/v1/friends/requests/:requestId/accept`
- GET `/api/v1/friends/list`
- DELETE `/api/v1/friends/:friendId`
- GET `/api/v1/leaderboard/global`
- GET `/api/v1/leaderboard/friends`
- GET `/api/v1/leaderboard/player/:playerId`

---

### Phase 7: Speech Integration (Days 15-16)
- [ ] Set up Google Cloud Speech API
- [ ] Implement audio processing
- [ ] Handle speech-to-text conversion
- [ ] Manage API quotas and errors

**Files to create:**
- `src/services/speechService.js`
- `config/speech-api.js`

**Integration point:**
- `POST /api/v1/words/validate` (uses speech service)

---

### Phase 8: Testing & Optimization (Days 17-21)
- [ ] Write unit tests for each service
- [ ] Integration tests for API endpoints
- [ ] Load testing for multiplayer scenarios
- [ ] Performance optimization (indexing, caching)
- [ ] Security audit

**Test coverage targets:**
- Auth: 95%+
- Games: 90%+
- Words: 85%+
- Social: 80%+

---

## Database Connection Pool

### PostgreSQL Setup
```javascript
// config/database.js
const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

module.exports = pool;
```

### Redis Setup
```javascript
// config/redis.js
const redis = require('redis');

const client = redis.createClient({
  host: process.env.REDIS_HOST,
  port: process.env.REDIS_PORT,
  password: process.env.REDIS_PASSWORD,
});

module.exports = client;
```

---

## Common Patterns

### 1. Controller Pattern
```javascript
// src/controllers/exampleController.js
const exampleService = require('../services/exampleService');

exports.getExample = async (req, res) => {
  try {
    const result = await exampleService.fetch(req.params.id);
    res.json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: { code: 'ERROR_CODE', message: error.message } 
    });
  }
};
```

### 2. Service Pattern
```javascript
// src/services/exampleService.js
const db = require('../config/database');

exports.fetch = async (id) => {
  const result = await db.query('SELECT * FROM table WHERE id = $1', [id]);
  return result.rows[0];
};
```

### 3. Error Handling
```javascript
// Standardized error response
res.status(statusCode).json({
  success: false,
  error: {
    code: 'ERROR_CODE',
    message: 'Human readable message'
  }
});
```

### 4. WebSocket Event Pattern
```javascript
socket.on('event-name', (data) => {
  try {
    // Process event
    io.to(roomId).emit('response-event', result);
  } catch (error) {
    socket.emit('error', { message: error.message });
  }
});
```

---

## Deployment Checklist

Before deploying to production:

- [ ] All environment variables configured
- [ ] Database migrations applied
- [ ] SSL certificates for HTTPS
- [ ] Rate limiting configured
- [ ] CORS properly configured
- [ ] Error logging set up
- [ ] Monitoring/alerts configured
- [ ] Database backups configured
- [ ] Redis persistence enabled
- [ ] Load testing completed
- [ ] Security audit completed
- [ ] API documentation complete

---

## Useful Commands

```bash
# Install dependencies
npm install

# Run development server with auto-reload
npm run dev

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Lint code
npm run lint

# Run database migrations
npm run migrate

# Seed test data
npm run seed

# Start production server
npm start
```

---

## Performance Targets

- **API Response Time:** < 200ms (p95)
- **WebSocket Event Latency:** < 100ms
- **Database Query Time:** < 50ms (p95)
- **Game State Sync Rate:** 60 FPS (16.67ms per frame)
- **Concurrent Players per Room:** 4 (tested to 100+)
- **Total Concurrent Connections:** 1000+

---

## Next Steps

1. **Start with Phase 1 (Authentication)**
   - Create database connection config
   - Implement user registration and login
   - Add JWT token generation

2. **Test API endpoints**
   - Use Postman or curl to verify endpoints
   - Test error scenarios

3. **Implement Phase 2 (Game Lobby)**
   - Game room creation and joining
   - Player state management

4. **Move to remaining phases in sequence**

---

## Support & Resources

- Express.js Docs: https://expressjs.com
- Socket.IO Docs: https://socket.io
- PostgreSQL Docs: https://www.postgresql.org/docs
- JWT Guide: https://jwt.io/introduction
