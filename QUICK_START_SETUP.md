# Loud2Race - Quick Start Setup

## 🚀 5-Minute Quick Start

### Prerequisites
- Node.js 16+ installed
- PostgreSQL 12+ installed
- npm or yarn package manager
- Git (for version control)

### Step 1: Backend Setup (3 minutes)

```bash
# Navigate to backend directory
cd /Users/ivan.ngan/Desktop/Project/futuretechs/company/Loud2Race/Backend

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your PostgreSQL credentials
nano .env
```

**Edit these in .env:**
```
DB_HOST=localhost
DB_PORT=5432
DB_NAME=loud2race
DB_USER=postgres
DB_PASSWORD=your_password
```

### Step 2: Database Setup (2 minutes)

```bash
# Create PostgreSQL database
createdb loud2race

# Apply schema
psql loud2race < database/schema.sql

# Verify (should show empty tables)
psql loud2race -c "SELECT * FROM users;"
```

### Step 3: Start Server

```bash
# Development mode (auto-reload)
npm run dev

# Or production mode
npm start
```

**Expected output:**
```
╔════════════════════════════════════════╗
║     Loud2Race Backend Server           ║
║     Running on port 3000               ║
║     Environment: development           ║
╚════════════════════════════════════════╝
```

### Step 4: Test API

```bash
# In another terminal, test health endpoint
curl http://localhost:3000/health

# Expected response:
# {"status":"ok","timestamp":"2024-01-20T10:30:00Z"}
```

✅ **Backend Ready!**

---

## 📱 Frontend Setup (GameMaker)

### Prerequisites
- GameMaker Studio 2 (LTS or latest)
- iOS/Android SDK (if testing on mobile)

### Quick Setup

1. **Open GameMaker Studio 2**
2. **Open project:** `Frontend/` folder
3. **Configure platforms:**
   - Windows/Mac: File → Preferences → SDK Locations
   - Android: Download Android SDK/NDK
   - iOS: Link Xcode

4. **Test Run:**
   - Click "Run" (green play button)
   - Emulator/simulator should start
   - Click "Play Now" to test

---

## 🧪 Quick API Tests

### Test 1: Health Check
```bash
curl http://localhost:3000/health
```

### Test 2: Get Word Categories
```bash
curl http://localhost:3000/api/v1/words/categories
```

### Test 3: Get Words (English Animals)
```bash
curl "http://localhost:3000/api/v1/words?category=animals&language=en&count=5"
```

### Test 4: Validate Word
```bash
curl -X POST http://localhost:3000/api/v1/words/validate \
  -H "Content-Type: application/json" \
  -d '{"submittedWord":"dog","targetWord":"dog","confidence":0.95}'
```

### Test 5: Register User
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username":"testuser",
    "email":"test@example.com",
    "password":"password123",
    "language":"en"
  }'
```

---

## 📦 Project Structure

```
Loud2Race/
├── Backend/                          # Node.js Backend
│   ├── src/
│   │   ├── server/app.js            # Express app (READY)
│   │   ├── routes/                  # API routes (READY)
│   │   │   ├── auth.js              # Auth endpoints
│   │   │   ├── games.js             # Game endpoints
│   │   │   ├── words.js             # Word endpoints
│   │   │   ├── friends.js           # Friend endpoints
│   │   │   └── leaderboard.js       # Leaderboard endpoints
│   │   └── socket.js                # WebSocket events (READY)
│   ├── database/
│   │   └── schema.sql               # Database schema (READY)
│   ├── config/                      # Configuration files
│   ├── package.json                 # Dependencies (READY)
│   └── .env.example                 # Environment template (READY)
│
├── Frontend/                        # GameMaker Studio
│   ├── GameMaker/
│   │   ├── sprites/                # Game assets
│   │   ├── sounds/                 # Audio files
│   │   ├── scripts/                # GML code
│   │   ├── objects/                # Game objects
│   │   └── rooms/                  # Game scenes
│   └── Assets/                     # External assets
│
├── README.md                        # Project overview (COMPLETE)
├── GAME_DESIGN.md                  # Game mechanics (COMPLETE)
├── API_DOCUMENTATION.md            # API reference (COMPLETE)
├── BACKEND_DEVELOPMENT_GUIDE.md   # Backend setup (COMPLETE)
├── FRONTEND_DEVELOPMENT_GUIDE.md  # Frontend setup (COMPLETE)
├── DEVELOPMENT_ROADMAP.md         # 21-day timeline (COMPLETE)
└── QUICK_START_SETUP.md           # This file
```

---

## 🛠️ Common Commands

### Backend Commands
```bash
# Start development server
npm run dev

# Start production server
npm start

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
```

### Database Commands
```bash
# Connect to database
psql loud2race

# View tables
\dt

# View users
SELECT * FROM users;

# Clear database
psql loud2race -c "DROP SCHEMA public CASCADE; CREATE SCHEMA public;"

# Restore schema
psql loud2race < database/schema.sql
```

---

## ⚠️ Troubleshooting

### Problem: "Database connection refused"
**Solution:**
```bash
# Make sure PostgreSQL is running
brew services start postgresql  # macOS
# or
sudo service postgresql start   # Linux

# Verify connection
psql -U postgres -h localhost
```

### Problem: "Port 3000 already in use"
**Solution:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>

# Or use different port
PORT=3001 npm run dev
```

### Problem: "npm ERR! 404 Not Found"
**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Problem: "Missing environment variables"
**Solution:**
```bash
# Copy .env.example to .env
cp .env.example .env

# Fill in required values:
nano .env

# Required variables:
# - DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
# - JWT_SECRET (any random string)
# - NODE_ENV (development/production)
```

---

## 📋 Checklist - Week 1 Day 1

Before starting development, complete:

- [ ] Node.js 16+ installed
- [ ] PostgreSQL installed and running
- [ ] Backend dependencies installed (`npm install`)
- [ ] `.env` file created and configured
- [ ] Database created (`createdb loud2race`)
- [ ] Schema applied (`psql loud2race < database/schema.sql`)
- [ ] Server starts without errors (`npm run dev`)
- [ ] Health check responds (`curl http://localhost:3000/health`)
- [ ] At least one API test passes
- [ ] GameMaker Studio installed (for frontend team)

**When all checked, you're ready to start Day 1 development!**

---

## 📞 Getting Help

**Backend Issues?**
→ See `BACKEND_DEVELOPMENT_GUIDE.md`

**Frontend Issues?**
→ See `FRONTEND_DEVELOPMENT_GUIDE.md`

**API Questions?**
→ See `API_DOCUMENTATION.md`

**Game Design Questions?**
→ See `GAME_DESIGN.md`

**Project Overview?**
→ See `README.md`

**Development Timeline?**
→ See `DEVELOPMENT_ROADMAP.md`

---

## 🎯 What's Next

### Day 1 Tasks
1. ✅ Complete setup above
2. 📝 Create `authController.js` with login/register logic
3. 🔐 Hash passwords with bcryptjs
4. 🧪 Write unit tests for auth routes
5. ✔️ All auth endpoints responding

### Day 2 Tasks
1. 🎮 Create `gameController.js`
2. 🏠 Implement room creation
3. 👥 Implement player joining
4. ✅ Add ready status tracking
5. ✔️ All game endpoints responding

### Ongoing
- Follow `DEVELOPMENT_ROADMAP.md` for complete 21-day plan
- Track progress in daily standups
- Update this checklist as you progress

---

## 📚 Documentation Files

| File | Purpose | Status |
|------|---------|--------|
| README.md | Project overview & specs | ✅ Ready |
| GAME_DESIGN.md | Game mechanics & flows | ✅ Ready |
| API_DOCUMENTATION.md | API reference guide | ✅ Ready |
| BACKEND_DEVELOPMENT_GUIDE.md | Backend setup & patterns | ✅ Ready |
| FRONTEND_DEVELOPMENT_GUIDE.md | GameMaker setup & screens | ✅ Ready |
| DEVELOPMENT_ROADMAP.md | 21-day timeline | ✅ Ready |
| QUICK_START_SETUP.md | This file | ✅ Ready |

---

## 🚀 You're Ready!

Everything is set up and ready for development.

**Next step:** Complete the setup above, then start Day 1 tasks!

**Questions?** Check the relevant documentation file above.

**Ready to code?** Let's build Loud2Race! 🎮
