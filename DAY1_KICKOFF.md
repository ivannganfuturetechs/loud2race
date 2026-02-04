# Loud2Race - Day 1 Kickoff Plan

**Date:** February 4, 2026
**Project:** Loud2Race - Voice Controlled Racing Game
**Objective:** Authentication System Implementation & Database Setup
**Status:** 🚀 LAUNCHED

---

## 🎯 Day 1 Mission

**Deliver a fully functional authentication system with:**
- ✅ User registration with password hashing
- ✅ User login with JWT token generation
- ✅ Database connected and schema applied
- ✅ Unit tests passing (85%+ coverage)
- ✅ All code committed to git

---

## 👥 Team Assignments (Day 1)

### Backend Lead Engineer
**Task:** Implement authController.js
**Files to Create:**
- ✅ `Backend/src/controllers/authController.js` - DONE
  - register() - User registration with bcryptjs
  - login() - User authentication
  - logout() - Session termination
  - getCurrentUser() - Get authenticated user profile
  - verifyToken() - Token validation helper

**Time:** 4-6 hours
**Acceptance Criteria:**
- [ ] All functions implemented
- [ ] Input validation complete
- [ ] Error handling comprehensive
- [ ] Database queries optimized
- [ ] All tests passing

---

### Backend Senior Engineer
**Task:** Create authentication middleware
**Files to Create:**
- ✅ `Backend/src/middleware/auth.js` - DONE
  - authenticate() - JWT verification middleware
  - optionalAuth() - Optional authentication
  - adminOnly() - Admin role checking (future)

**Time:** 2-3 hours
**Acceptance Criteria:**
- [ ] Middleware catches all error cases
- [ ] Token validation working
- [ ] User data attached to request
- [ ] Protected routes functional
- [ ] Error responses standardized

---

### DevOps Engineer
**Task:** Environment setup
**Files to Create:**
- ✅ `Backend/src/config/database.js` - DONE
  - PostgreSQL connection pool
  - Connection error handling
  - Health checks

**Steps:**
1. [ ] Create PostgreSQL database
   ```bash
   createdb loud2race
   ```

2. [ ] Apply database schema
   ```bash
   psql loud2race < Backend/database/schema.sql
   ```

3. [ ] Configure .env file
   ```bash
   cp Backend/.env.example Backend/.env
   # Edit with database credentials:
   # DB_HOST=localhost
   # DB_PORT=5432
   # DB_NAME=loud2race
   # DB_USER=postgres
   # DB_PASSWORD=<your_password>
   # JWT_SECRET=<random_string>
   ```

4. [ ] Verify database connection
   ```bash
   psql loud2race -c "\dt"
   # Should list all 11 tables
   ```

5. [ ] Install npm dependencies
   ```bash
   cd Backend
   npm install
   ```

6. [ ] Test server startup
   ```bash
   npm run dev
   # Expected output: Server running on port 3000
   ```

**Time:** 1-2 hours
**Acceptance Criteria:**
- [ ] PostgreSQL running
- [ ] Database created and schema applied
- [ ] .env configured with valid credentials
- [ ] npm dependencies installed
- [ ] Server starts without errors
- [ ] Can connect to database from app

---

### QA/Test Engineer
**Task:** Write authentication unit tests
**Files to Create:**
- ✅ `Backend/tests/auth.test.js` - DONE
  - Registration tests (happy path + error cases)
  - Login tests (valid/invalid credentials)
  - Logout tests
  - Password hashing tests
  - JWT token tests

**Test Coverage:**
- [ ] POST /register happy path (success)
- [ ] POST /register missing fields (error)
- [ ] POST /register invalid email (error)
- [ ] POST /register password too short (error)
- [ ] POST /register username exists (error)
- [ ] POST /register email exists (error)
- [ ] POST /login successful (success)
- [ ] POST /login missing credentials (error)
- [ ] POST /login wrong password (error)
- [ ] POST /login inactive user (error)
- [ ] POST /logout (success)
- [ ] Password hashing working
- [ ] JWT generation working
- [ ] JWT verification working

**Time:** 3-4 hours
**Acceptance Criteria:**
- [ ] All unit tests written
- [ ] 85%+ code coverage
- [ ] All tests passing
- [ ] Edge cases covered
- [ ] Test documentation complete

---

## 📋 Implementation Checklist

### Backend Implementation
**authController.js:**
- [x] register() function
  - [x] Input validation (username, email, password)
  - [x] Email format validation
  - [x] Password length check (minimum 6 characters)
  - [x] Check for duplicate username
  - [x] Check for duplicate email
  - [x] Hash password with bcryptjs
  - [x] Insert user in database
  - [x] Generate JWT token
  - [x] Return user data + token

- [x] login() function
  - [x] Input validation
  - [x] Find user by email
  - [x] Check if user is active
  - [x] Verify password with bcrypt
  - [x] Update last_login timestamp
  - [x] Generate JWT token
  - [x] Return user data + token

- [x] logout() function
  - [x] Basic implementation
  - [x] Success response

- [x] getCurrentUser() function
  - [x] Extract userId from request
  - [x] Query user profile from database
  - [x] Return user data

- [x] verifyToken() function
  - [x] Extract token from header
  - [x] Verify JWT signature
  - [x] Return token validity status

**Middleware (auth.js):**
- [x] authenticate() middleware
  - [x] Extract token from Authorization header
  - [x] Verify JWT signature
  - [x] Attach user data to request
  - [x] Handle token expiration
  - [x] Handle invalid tokens

- [x] optionalAuth() middleware
  - [x] Attempt authentication
  - [x] Allow request to continue if no token
  - [x] Silently fail for invalid tokens

- [x] adminOnly() middleware
  - [x] Check if user authenticated
  - [x] Placeholder for admin role check

**Database Config:**
- [x] database.js connection pool
  - [x] PostgreSQL connection setup
  - [x] Connection pool configuration
  - [x] Error handling
  - [x] Logging

**Updated Routes:**
- [x] auth.js routes
  - [x] POST /register → authController.register
  - [x] POST /login → authController.login
  - [x] POST /logout → authController.logout
  - [x] GET /me → authController.getCurrentUser (with auth middleware)
  - [x] POST /verify → authController.verifyToken

### Database Setup
- [ ] PostgreSQL installed and running
- [ ] Database created: `loud2race`
- [ ] Schema applied from `Backend/database/schema.sql`
- [ ] 11 tables created:
  - [ ] users
  - [ ] game_sessions
  - [ ] game_players
  - [ ] game_rounds
  - [ ] word_submissions
  - [ ] game_results
  - [ ] friends
  - [ ] friend_requests
  - [ ] player_statistics
  - [ ] leaderboard
  - [ ] audit_logs

### Environment Setup
- [ ] .env file created from .env.example
- [ ] Database credentials configured
- [ ] JWT_SECRET configured
- [ ] NODE_ENV set to development

### Testing
- [ ] Unit tests written (auth.test.js)
- [ ] All tests passing
- [ ] Code coverage: 85%+
- [ ] Coverage report generated

### Version Control
- [ ] All files committed to git
- [ ] Commit messages clear and descriptive
- [ ] No uncommitted changes

---

## 🚀 Quick Start (DevOps)

```bash
# 1. Create database
createdb loud2race

# 2. Apply schema
psql loud2race < Backend/database/schema.sql

# 3. Verify tables
psql loud2race -c "\dt"

# 4. Copy .env
cp Backend/.env.example Backend/.env

# 5. Edit .env with your credentials
nano Backend/.env

# 6. Install dependencies
cd Backend
npm install

# 7. Start server
npm run dev

# Expected output:
# ╔════════════════════════════════════════╗
# ║     Loud2Race Backend Server           ║
# ║     Running on port 3000               ║
# ║     Environment: development           ║
# ╚════════════════════════════════════════╝
```

---

## 🧪 Testing (QA)

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm test -- --coverage

# Expected output:
# Test Suites: 1 passed, 1 total
# Tests:       15 passed, 15 total
# Snapshots:   0 total
# Time:        2.345s
# Coverage:    85%+
```

---

## 📝 API Testing (Manual)

### Test 1: Register User
```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Password123!",
    "language": "en"
  }'

# Expected response:
# {
#   "success": true,
#   "data": {
#     "userId": "uuid...",
#     "username": "testuser",
#     "email": "test@example.com",
#     "token": "eyJhbGci...",
#     "expiresIn": "7d"
#   }
# }
```

### Test 2: Login User
```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123!"
  }'

# Expected response:
# {
#   "success": true,
#   "data": {
#     "userId": "uuid...",
#     "username": "testuser",
#     "token": "eyJhbGci...",
#     "expiresIn": "7d"
#   }
# }
```

### Test 3: Get Current User (with token)
```bash
# Replace TOKEN with actual JWT from login
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer TOKEN"

# Expected response:
# {
#   "success": true,
#   "data": {
#     "id": "uuid...",
#     "username": "testuser",
#     "email": "test@example.com",
#     "language": "en",
#     "created_at": "2026-02-04T...",
#     "last_login": "2026-02-04T..."
#   }
# }
```

### Test 4: Logout
```bash
curl -X POST http://localhost:3000/api/v1/auth/logout

# Expected response:
# {
#   "success": true,
#   "message": "Logged out successfully"
# }
```

---

## ✅ Definition of Done

### All Work Must Meet:
- ✅ Code implemented and committed
- ✅ Unit tests passing (85%+ coverage)
- ✅ Integration tests passing
- ✅ Manual API tests passing
- ✅ Code review approved (minimum 1 approval)
- ✅ No lint errors
- ✅ Documentation updated
- ✅ Git history clean

### Specific to Authentication:
- ✅ All 3 auth endpoints working
- ✅ Passwords hashed with bcryptjs
- ✅ JWT tokens generated (7-day expiration)
- ✅ Database schema applied
- ✅ Environment variables configured
- ✅ Error handling comprehensive
- ✅ Edge cases covered in tests
- ✅ Performance acceptable (<200ms)

---

## 📊 Success Metrics

| Metric | Target | Status |
|--------|--------|--------|
| Endpoints Working | 3/3 | 🟡 In Progress |
| Tests Passing | 15/15 | 🟡 In Progress |
| Test Coverage | 85%+ | 🟡 In Progress |
| Code Review | 1 approval | 🟡 Pending |
| Commits | Clean history | 🟡 Pending |
| API Response | <200ms | 🟡 Testing |
| Database | Connected | 🟡 Setup phase |

---

## 📞 Team Contacts

**Issues / Blockers:**
- Slack: #loud2race-dev
- Email: team@loud2race.com
- Standup: Daily 09:00 AM

**Code Review:**
- Pull requests to main require 1 approval
- CTO reviews all auth changes
- Tests must pass before merge

---

## 📅 Timeline

**Morning (Kickoff - 10:00 AM):**
- Team meeting
- Review this document
- Assign final tasks
- DevOps starts database setup

**Mid-day (Progress - 1:00 PM):**
- Backend implementing authController.js
- QA writing unit tests
- DevOps finalizing environment
- Check-in on blockers

**Late Day (Integration - 4:00 PM):**
- All code written
- Tests being run
- Code review in progress

**EOD (Completion - 6:00 PM):**
- All endpoints tested and working
- Tests passing with 85%+ coverage
- Code committed to git
- Team standup summary

---

## 🎉 Day 1 Success = Ready for Day 2

When Day 1 is complete:
- ✅ 3 auth endpoints fully functional
- ✅ JWT tokens working
- ✅ Passwords hashing
- ✅ Database connected
- ✅ Tests passing
- ✅ Code committed

**Next:** Day 2 will build on this foundation with the game lobby system.

---

**Status:** 🚀 Launching now
**Expected Completion:** End of business today (February 4, 2026)
**Team:** Ready and assigned
**Let's ship it! 🚀**
