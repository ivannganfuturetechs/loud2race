# Loud2Race - API Documentation

## Base URL
```
http://localhost:3000/api/v1
Production: https://api.loud2race.com/api/v1
```

---

## 1. Authentication Endpoints

### 1.1 Register User
```
POST /auth/register
Content-Type: application/json

{
  "username": "player1",
  "email": "player1@example.com",
  "password": "securePassword123",
  "language": "en"
}

Response 201:
{
  "success": true,
  "user": {
    "id": "user-123",
    "username": "player1",
    "email": "player1@example.com",
    "createdAt": "2026-02-04T10:30:00Z"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### 1.2 Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "player1@example.com",
  "password": "securePassword123"
}

Response 200:
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "user-123",
    "username": "player1",
    "stats": {
      "totalGames": 45,
      "wins": 28,
      "avgTime": 142000
    }
  }
}
```

### 1.3 Logout
```
POST /auth/logout
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

## 2. Game Endpoints

### 2.1 Create Game Room
```
POST /games/create
Authorization: Bearer {token}
Content-Type: application/json

{
  "gameMode": "multiplayer",
  "wordCategory": "animals",
  "language": "en",
  "maxPlayers": 4,
  "aiDifficulty": "medium"
}

Response 201:
{
  "success": true,
  "room": {
    "roomId": "room-abc123",
    "hostId": "user-123",
    "gameMode": "multiplayer",
    "wordCategory": "animals",
    "language": "en",
    "maxPlayers": 4,
    "currentPlayers": 1,
    "status": "waiting",
    "createdAt": "2026-02-04T10:30:00Z"
  }
}
```

### 2.2 Join Game Room
```
POST /games/:roomId/join
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "message": "Joined room successfully",
  "room": {
    "roomId": "room-abc123",
    "currentPlayers": 2,
    "players": [
      {"id": "user-123", "username": "player1", "ready": false},
      {"id": "user-456", "username": "player2", "ready": false}
    ]
  }
}
```

### 2.3 Player Ready
```
PUT /games/:roomId/ready
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "room": {
    "roomId": "room-abc123",
    "allReady": false,
    "players": [
      {"id": "user-123", "username": "player1", "ready": true},
      {"id": "user-456", "username": "player2", "ready": false}
    ]
  }
}
```

### 2.4 Start Game
```
POST /games/:roomId/start
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "game": {
    "gameId": "game-xyz789",
    "roomId": "room-abc123",
    "status": "started",
    "words": ["apple", "banana", "cherry"],
    "startTime": "2026-02-04T10:31:00Z",
    "timeLimit": 300000
  }
}
```

### 2.5 Submit Word Recognition
```
POST /games/:gameId/submit-word
Authorization: Bearer {token}
Content-Type: application/json

{
  "spokenWord": "apple",
  "expectedWord": "apple",
  "confidence": 0.92,
  "audioBuffer": "base64EncodedAudio",
  "timestamp": 1644008460000
}

Response 200:
{
  "success": true,
  "result": {
    "isCorrect": true,
    "confidence": 0.92,
    "wordsCorrect": 5,
    "wordsTotal": 8,
    "currentPosition": 2
  }
}
```

### 2.6 Get Game Status
```
GET /games/:gameId/status
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "gameStatus": {
    "gameId": "game-xyz789",
    "status": "started",
    "players": [
      {
        "id": "user-123",
        "username": "player1",
        "position": 2.5,
        "speed": 85,
        "wordsCorrect": 5,
        "totalWords": 8
      },
      {
        "id": "user-456",
        "username": "player2",
        "position": 2.1,
        "speed": 72,
        "wordsCorrect": 4,
        "totalWords": 8
      }
    ],
    "elapsedTime": 45000
  }
}
```

### 2.7 Finish Game
```
POST /games/:gameId/finish
Authorization: Bearer {token}
Content-Type: application/json

{
  "finishTime": 142000,
  "wordsCorrect": 18,
  "wordTotal": 20,
  "accuracy": 0.90
}

Response 200:
{
  "success": true,
  "result": {
    "gameId": "game-xyz789",
    "placement": 1,
    "finishTime": 142000,
    "accuracy": 0.90,
    "pointsEarned": 245,
    "winner": true
  }
}
```

---

## 3. Word Endpoints

### 3.1 Get Words by Category
```
GET /words/categories
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "categories": [
    {
      "id": "animals",
      "name": "Animals",
      "wordCount": 45
    },
    {
      "id": "food",
      "name": "Food",
      "wordCount": 38
    }
  ]
}
```

### 3.2 Get Words for Game
```
GET /words?category=animals&language=en&count=20
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "words": ["dog", "cat", "lion", "tiger", ...],
  "category": "animals",
  "language": "en",
  "count": 20
}
```

### 3.3 Validate Word Recognition
```
POST /words/validate
Authorization: Bearer {token}
Content-Type: application/json

{
  "spokenWord": "apple",
  "targetWord": "apple",
  "language": "en"
}

Response 200:
{
  "success": true,
  "isMatch": true,
  "confidence": 0.92,
  "similarity": 0.98
}
```

---

## 4. Friend Endpoints

### 4.1 Add Friend
```
POST /friends/add
Authorization: Bearer {token}
Content-Type: application/json

{
  "friendUsername": "player2"
}

Response 201:
{
  "success": true,
  "friendRequest": {
    "id": "req-123",
    "from": "user-123",
    "to": "user-456",
    "status": "pending",
    "createdAt": "2026-02-04T10:30:00Z"
  }
}
```

### 4.2 Accept Friend Request
```
PUT /friends/requests/:requestId/accept
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "friend": {
    "id": "user-456",
    "username": "player2",
    "status": "online",
    "lastSeen": "2026-02-04T10:25:00Z"
  }
}
```

### 4.3 Get Friends List
```
GET /friends/list
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "friends": [
    {
      "id": "user-456",
      "username": "player2",
      "status": "online",
      "lastSeen": "2026-02-04T10:30:00Z"
    },
    {
      "id": "user-789",
      "username": "player3",
      "status": "offline",
      "lastSeen": "2026-02-03T15:00:00Z"
    }
  ],
  "count": 2
}
```

### 4.4 Remove Friend
```
DELETE /friends/:friendId
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "message": "Friend removed successfully"
}
```

---

## 5. Leaderboard Endpoints

### 5.1 Global Leaderboard
```
GET /leaderboard/global?limit=100&offset=0
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "leaderboard": [
    {
      "rank": 1,
      "username": "speedmaster",
      "totalPoints": 15420,
      "gamesWon": 142,
      "avgTime": 128000
    },
    {
      "rank": 2,
      "username": "player1",
      "totalPoints": 14890,
      "gamesWon": 128,
      "avgTime": 135000
    }
  ]
}
```

### 5.2 Friend Leaderboard
```
GET /leaderboard/friends
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "leaderboard": [
    {
      "rank": 1,
      "username": "player2",
      "totalPoints": 8950,
      "gamesWon": 68,
      "avgTime": 142000
    }
  ]
}
```

### 5.3 Player Stats
```
GET /leaderboard/player/:playerId
Authorization: Bearer {token}

Response 200:
{
  "success": true,
  "player": {
    "username": "player1",
    "totalGames": 156,
    "gamesWon": 98,
    "winRate": 0.628,
    "totalPoints": 14890,
    "avgTime": 135000,
    "bestTime": 98000,
    "avgAccuracy": 0.87,
    "languagesPlayed": ["en", "zh-HK", "zh-CN"]
  }
}
```

---

## 6. WebSocket Events (Real-time)

### Connection
```javascript
// Connect
socket.connect('wss://api.loud2race.com/socket', {
  token: 'Bearer {token}',
  roomId: 'room-abc123'
});

// Disconnect
socket.disconnect();
```

### Events
```javascript
// Receive: Player joined
'player-joined': {
  playerId: 'user-456',
  username: 'player2',
  totalPlayers: 2
}

// Receive: Game started
'game-started': {
  gameId: 'game-xyz789',
  words: ['apple', 'banana', ...],
  startTime: 1644008460000
}

// Receive: Player position update
'position-update': {
  playerId: 'user-456',
  position: 2.5,
  speed: 85,
  wordsCorrect: 5
}

// Send: Player word submission
'submit-word': {
  word: 'apple',
  confidence: 0.92,
  timestamp: 1644008465000
}

// Receive: Game finished
'game-finished': {
  gameId: 'game-xyz789',
  winner: {
    playerId: 'user-123',
    username: 'player1',
    finishTime: 142000
  },
  rankings: [...]
}
```

---

## Error Handling

### Standard Error Response
```json
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Invalid token",
    "details": "Token has expired"
  }
}
```

### Common Error Codes
- `UNAUTHORIZED` - Invalid or missing token
- `FORBIDDEN` - Insufficient permissions
- `NOT_FOUND` - Resource not found
- `INVALID_INPUT` - Invalid request parameters
- `GAME_NOT_FOUND` - Game room doesn't exist
- `GAME_FULL` - Room is at max capacity
- `GAME_STARTED` - Cannot join started game
- `INVALID_WORD` - Word not recognized

---

## Rate Limiting

- **Requests:** 100 per minute
- **WebSocket Messages:** 60 per second
- **File Upload:** 5MB max

---

**API Version:** 1.0
**Last Updated:** February 4, 2026
