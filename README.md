# 🏎️ Loud2Race - Voice Controlled Racing Game

**A multiplayer voice-recognition racing game where players speak words to accelerate their cars**

---

## 📋 Project Overview

### Core Concept
Players race against AI and friends by correctly speaking words displayed on screen. Fast and accurate speech recognition determines car acceleration and determines the winner who reaches the goal first.

### Key Features
- ✅ **Voice Recognition:** Speak displayed words to control car acceleration
- ✅ **Multiplayer:** Online racing with up to 4 players
- ✅ **Word Generation:** Auto-generated words by category or custom words
- ✅ **Multi-language:** English, Cantonese, Mandarin (expandable)
- ✅ **Cross-platform:** iOS and Android support
- ✅ **Social:** Friend system and online lobbies
- ✅ **Real-time:** Multiplayer synchronization with time tracking

---

## 🎮 Game Flow

### Page 1: Login/Home
```
[Login/Register] → Username & Password
                 ↓
         [Game Mode Selection]
            ↙      ↘
       [Single]   [Multiplayer]
       
         [Friends Button]
```

### Page 2: Game Setup
```
[Select Word Type or Enter Custom]
- Animals, Food, Colors, Custom Input
     ↓
[Select Language]
- English, Cantonese, Mandarin
     ↓
[Play Button]
```

### Page 3: Single Player Race
```
4 Cars Racing:
├─ Player's Car (blue)
├─ AI Car 1 (red)
├─ AI Car 2 (green)
└─ AI Car 3 (yellow)

On Screen: [Word: "APPLE"]
Player speaks: "APPLE"
→ Correct! Car accelerates
→ Wrong/Silent! No action

Goal: First to finish line wins
Record: Time to goal
```

### Page 4: Multiplayer Lobby
```
Host creates room → Select word type/custom → Invite friends
Friends join → Ready button
All ready → Play button starts race
4 cars (one per player) race to goal
Winner is first to cross finish line
```

### Page 5: Friends
```
Add Friends → Username search → Send request
View Friends → Start Game with Friend
Remove Friends
```

---

## 🏗️ Architecture

### Backend Stack
- **Language:** Node.js / Python
- **Database:** PostgreSQL (user, game data) + Redis (real-time)
- **Real-time:** WebSocket for multiplayer sync
- **Speech API:** Google Cloud Speech-to-Text / Azure Speech Services
- **Cloud:** AWS / Azure / Google Cloud
- **Authentication:** JWT tokens

### Frontend Stack
- **Game Engine:** GameMaker Studio
- **Backend Communication:** REST API + WebSocket
- **Speech Input:** Platform-native APIs (iOS: AVAudioEngine, Android: SpeechRecognizer)

### Service Architecture
```
┌─────────────────────────────────────────────┐
│         GameMaker Frontend (iOS/Android)    │
└────────────────────┬────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
    ┌───▼──────┐           ┌──────▼────┐
    │  REST    │           │ WebSocket │
    │   API    │           │  (Real-   │
    │          │           │   time)   │
    └───┬──────┘           └──────┬────┘
        │                         │
    ┌───▼─────────────────────────▼────┐
    │      Backend Server (Node.js)     │
    │  - User Management                │
    │  - Game Logic & Validation        │
    │  - Multiplayer Sync              │
    │  - Game History & Leaderboards   │
    └───┬─────────────────────┬────────┘
        │                     │
    ┌───▼──────────┐  ┌──────▼──────┐
    │  PostgreSQL  │  │   Redis     │
    │  (Persistence)│  │ (Real-time) │
    └──────────────┘  └─────────────┘
```

---

## 📁 Project Structure

```
Loud2Race/
├── Backend/
│   ├── src/
│   │   ├── server/
│   │   │   ├── app.js                 # Express app
│   │   │   ├── socket.js              # WebSocket handlers
│   │   │   └── config.js              # Configuration
│   │   ├── routes/
│   │   │   ├── auth.js                # Login/Register
│   │   │   ├── users.js               # User management
│   │   │   ├── games.js               # Game endpoints
│   │   │   ├── friends.js             # Friend system
│   │   │   └── leaderboard.js         # Leaderboards
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── gameController.js
│   │   │   ├── friendController.js
│   │   │   └── speechController.js
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   ├── Game.js
│   │   │   ├── Friend.js
│   │   │   └── GameResult.js
│   │   ├── services/
│   │   │   ├── speechService.js       # Speech-to-text
│   │   │   ├── gameService.js         # Game logic
│   │   │   ├── multiplayerService.js  # Multiplayer sync
│   │   │   └── wordService.js         # Word generation
│   │   ├── middleware/
│   │   │   ├── auth.js                # JWT verification
│   │   │   ├── errorHandler.js
│   │   │   └── validation.js
│   │   └── utils/
│   │       ├── logger.js
│   │       └── helpers.js
│   ├── database/
│   │   ├── migrations/
│   │   ├── seeds/
│   │   └── schema.sql
│   ├── config/
│   │   ├── database.js
│   │   ├── redis.js
│   │   └── speech-api.js
│   ├── tests/
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
├── Frontend/
│   ├── GameMaker/
│   │   ├── sprites/
│   │   ├── sounds/
│   │   ├── scripts/
│   │   │   ├── networking.gml
│   │   │   ├── speechRecognition.gml
│   │   │   ├── gameLogic.gml
│   │   │   └── ui.gml
│   │   ├── objects/
│   │   ├── rooms/
│   │   │   ├── LoginRoom
│   │   │   ├── HomeRoom
│   │   │   ├── GameSetupRoom
│   │   │   ├── GameRoom (Single)
│   │   │   ├── MultiplayerLobbyRoom
│   │   │   ├── GameRoom (Multiplayer)
│   │   │   └── FriendsRoom
│   │   └── Loud2Race.project.gmx
│   └── Assets/
│
├── Documentation/
│   ├── GAME_DESIGN.md
│   ├── API_DOCUMENTATION.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE_SCHEMA.md
│   ├── SETUP_GUIDE.md
│   └── DEVELOPMENT_ROADMAP.md
│
├── .gitignore
├── LICENSE
└── git repo
```

---

## 🔑 Key Specifications

### Platforms
- **iOS 13+** - Voice input via AVAudioEngine
- **Android 8+** - Voice input via SpeechRecognizer API

### Languages Supported
1. **English** ✅ (Primary)
2. **Cantonese** ✅
3. **Mandarin** ✅
4. **Future:** Spanish, French, Japanese, Korean, etc.

### Word Categories
- **Animals** (30+ words)
- **Food** (30+ words)
- **Colors** (20+ words)
- **Body Parts** (20+ words)
- **Countries** (20+ words)
- **Objects** (30+ words)
- **Custom** (Player enters)

### Game Modes
1. **Single Player:** 1 Player + 3 AI
2. **Multiplayer:** 2-4 Players Online

### Multiplayer Constraints
- **Min Players:** 2
- **Max Players:** 4
- **Match Duration:** ~2-5 minutes
- **Sync Frequency:** 60 FPS

---

## 🛠️ Tech Stack Summary

| Component | Technology |
|-----------|-----------|
| **Backend Language** | Node.js / Python |
| **Game Engine** | GameMaker Studio |
| **Database** | PostgreSQL |
| **Real-time** | Redis + WebSocket |
| **Speech API** | Google Cloud / Azure |
| **Authentication** | JWT |
| **Hosting** | AWS / Azure / GCP |
| **Mobile** | iOS 13+ / Android 8+ |
| **Version Control** | Git |

---

## 📅 Development Phases

### Phase 1: Backend MVP (Weeks 1-2)
- User authentication system
- Game lobby creation
- Single player game logic
- Word generation service
- Database schema

### Phase 2: Multiplayer (Weeks 3-4)
- WebSocket real-time sync
- Multiplayer game logic
- Friend system
- Leaderboards

### Phase 3: Frontend (Weeks 5-8)
- GameMaker UI implementation
- Speech recognition integration
- Game mechanics
- Mobile optimization

### Phase 4: Polish & Deployment (Weeks 9-10)
- Performance optimization
- Bug fixes and testing
- Cloud deployment
- App store submission

---

## 🚀 Getting Started

See the following documents for setup:
- [SETUP_GUIDE.md](Documentation/SETUP_GUIDE.md) - Environment setup
- [GAME_DESIGN.md](Documentation/GAME_DESIGN.md) - Detailed game design
- [API_DOCUMENTATION.md](Documentation/API_DOCUMENTATION.md) - API endpoints
- [DEVELOPMENT_ROADMAP.md](Documentation/DEVELOPMENT_ROADMAP.md) - Sprint planning

---

## 👥 Team Structure

- **Backend Lead:** Oversees API and database
- **Frontend Lead:** GameMaker development
- **DevOps/Cloud:** Infrastructure and deployment
- **QA:** Testing and bug reporting
- **Product Manager:** Feature prioritization

---

## 📝 Next Steps

1. Set up backend environment
2. Create database schema
3. Implement authentication
4. Build game lobby system
5. Integrate speech recognition
6. Create frontend UI in GameMaker
7. Test multiplayer synchronization
8. Deploy to cloud
9. Submit to app stores

---

**Status:** 🟢 Project Initialized
**Last Updated:** February 4, 2026
**Version:** 1.0 - Initial Setup
