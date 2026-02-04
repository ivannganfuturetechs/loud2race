# 👥 Loud2Race Team Contacts & Assignments

**Project:** Loud2Race - Voice Controlled Racing Game  
**Duration:** 21 Days (February 4 - February 24, 2026)  
**Team Size:** 9 Members  

---

## 🏢 Organization Structure

```
Project Manager / CTO
    ├── Backend Lead Engineer
    │   ├── Senior Backend Engineer
    │   └── Backend QA/Test Engineer
    ├── Frontend Lead (GameMaker)
    │   ├── GameMaker Multiplayer Dev
    │   └── Mobile Platform Specialist
    ├── QA Lead
    │   └── Performance & Security Tester
    └── DevOps Engineer
```

---

## 📍 Backend Team (3 Members)

### 🎯 Lead Backend Engineer
**Role:** Architecture, System Design, Code Review  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- Overall backend architecture
- authController implementation ✅
- Database schema design ✅
- Code quality & performance
- Team technical decisions
- API design & standardization

**Day 1 Deliverables:** ✅ COMPLETE
- authController.js (210 lines)
- Database configuration
- Route implementations
- Error handling

**Day 2-7 Tasks:**
- Game controller implementation
- Game service layer
- Word management endpoints
- Game mechanics logic
- API testing & optimization

**Files Owned:**
- `Backend/src/controllers/`
- `Backend/src/services/`
- `Backend/src/routes/`

---

### 🚀 Senior Backend Engineer
**Role:** Advanced Features, Integrations, Performance  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- Advanced feature development
- Third-party API integrations
- Performance optimization
- Security hardening
- Database query optimization

**Day 1 Deliverables:** ✅ COMPLETE
- auth.js middleware (65 lines)
- JWT verification logic
- Role-based access control setup

**Day 2-10 Tasks:**
- Friends & social features
- Leaderboard system
- Speech API integration
- WebSocket event handling
- Performance monitoring

**Files Owned:**
- `Backend/src/middleware/`
- `Backend/src/socket.js`
- Integration endpoints

---

### 🧪 QA/Test Engineer (Backend)
**Role:** Testing, Quality Assurance, Test Infrastructure  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- Unit test writing
- Test infrastructure
- Code coverage tracking
- Bug identification
- Test automation

**Day 1 Deliverables:** ✅ COMPLETE
- auth.test.js (320+ lines)
- 20+ test cases
- Test setup & mocking

**Day 2-14 Tasks:**
- Game route testing
- Game service testing
- Integration tests
- Load testing preparation
- CI/CD test automation

**Files Owned:**
- `Backend/tests/`
- Test configuration
- Test utilities

---

## 🎮 Frontend Team (3 Members)

### 🎨 Lead GameMaker Developer
**Role:** Frontend Architecture, UI/UX Design, Performance  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- GameMaker project setup
- UI/UX design & implementation
- 7 main screens development
- Visual effects & animations
- Mobile performance optimization

**Starts:** Day 11 (Week 2)  
**Duration:** Days 11-21 (11 days)

**Main Screens (7 total):**
1. Login/Registration Screen
2. Main Lobby Screen
3. Game Selection Screen
4. Pre-game Lobby (waiting for players)
5. Game Play Screen (main game)
6. Results Screen
7. Leaderboard Screen

**Files to Create:**
- GameMaker project files
- GML scripts for UI
- Sprite assets
- Animation definitions

---

### 🕹️ GameMaker Developer (Multiplayer)
**Role:** Multiplayer Logic, Real-time Sync, WebSocket Integration  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- Multiplayer game logic
- Real-time player synchronization
- WebSocket event handling
- Turnbased mechanics
- Cross-device sync

**Starts:** Day 13 (Week 2)  
**Duration:** Days 13-21 (9 days)

**Features to Implement:**
- Room joining logic
- Player list management
- Turn-based updates
- Score synchronization
- Game state consistency

**Dependencies:**
- Requires backend game endpoints (Days 2-7)
- Requires WebSocket setup (Days 8-10)
- Requires lead developer screens (Days 11-12)

---

### 📱 Mobile Platform Specialist
**Role:** iOS/Android Optimization, Platform-Specific Features  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- iOS build optimization
- Android build optimization
- Platform-specific features
- Device compatibility testing
- Performance on low-end devices

**Starts:** Day 19 (Week 3)  
**Duration:** Days 19-21 (3 days)

**Focus Areas:**
- Device testing (iPhone, iPad, Android tablets)
- Camera/microphone access
- Battery optimization
- Network handling
- App Store submission prep

**Devices to Test:**
- iPhone 12, 13, 14, 15 (iOS)
- Samsung Galaxy S20, S21, S22 (Android)
- iPad Air 4, 5 (iOS tablet)
- Samsung Galaxy Tab S6, S7 (Android tablet)

---

## 🔍 QA Team (2 Members)

### 👨‍💼 QA Lead
**Role:** Test Planning, Integration Testing, Release Management  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- Test planning & strategy
- Integration testing
- User acceptance testing
- Release readiness verification
- Bug severity assessment

**Starts:** Day 8 (integration phase)  
**Duration:** Days 8-21 (14 days)

**Test Plans:**
- API integration tests
- End-to-end game flow
- Multiplayer scenarios
- Error handling verification
- User journey testing

**Test Cases to Create:**
- Registration to game completion flow
- Multiplayer game scenarios
- Network failure handling
- Token expiration handling
- Database consistency

---

### 🔐 Performance & Security Tester
**Role:** Load Testing, Security Audits, Penetration Testing  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- Load testing & performance profiling
- Security vulnerability scanning
- Penetration testing
- API stress testing
- Performance optimization

**Starts:** Day 16 (optimization phase)  
**Duration:** Days 16-21 (6 days)

**Testing Areas:**
- API load capacity (target: <200ms p95)
- Database connection limits
- Memory usage profiling
- Security vulnerability scan
- SQL injection testing
- XSS vulnerability testing
- Token security validation
- Password security validation

**Tools:**
- Apache JMeter (load testing)
- OWASP ZAP (security scanning)
- Artillery (stress testing)
- Postman (API testing)

---

## 🛠️ DevOps Team (1 Member)

### ⚙️ DevOps Engineer
**Role:** Infrastructure, Deployment, Monitoring  
**Email:** [ASSIGN NAME]  
**Slack:** @[USERNAME]  
**Phone:** [ASSIGN PHONE]  

**Key Responsibilities:**
- Infrastructure setup & management
- Database administration
- Deployment automation
- Monitoring & alerting
- CI/CD pipeline

**Day 1 Tasks:**
- [ ] PostgreSQL setup
- [ ] Database creation
- [ ] Schema application
- [ ] .env configuration
- [ ] npm dependency installation

**Ongoing Responsibilities:**
- Database backups
- Connection pool monitoring
- Server health checks
- Performance monitoring
- Deployment procedures

**Infrastructure Stack:**
- **Database:** PostgreSQL (local → cloud)
- **Cache:** Redis (future)
- **Server:** Node.js + Express.js
- **Deployment:** Azure/AWS (future)
- **Monitoring:** PM2, health checks
- **Logs:** Console + file logging

**Tasks by Phase:**
- **Days 1-7:** Local development setup
- **Days 8-14:** Staging environment
- **Days 15-18:** Production readiness
- **Days 19-21:** Deployment & monitoring

---

## 📅 Daily Schedule

### Daily Standup
**Time:** 09:00 AM (30 minutes)  
**Who:** All team members  
**Format:**
1. What did you complete yesterday?
2. What are you working on today?
3. Any blockers or issues?

**Location:** [ASSIGN MEETING LINK]  
**Slack:** #loud2race-standup

---

### Weekly Review
**Time:** Friday 5:00 PM (1 hour)  
**Who:** All team members + stakeholders  
**Format:**
1. Week summary
2. Completed deliverables
3. Next week planning
4. Roadmap adjustments

**Location:** [ASSIGN MEETING LINK]

---

### Sync Meetings (By Role)

**Backend Daily Sync**
- **Time:** 12:00 PM (15 min)
- **Attendees:** 3 backend members
- **Focus:** Code integration, API design

**Frontend Daily Sync**
- **Time:** 2:00 PM (15 min)
- **Attendees:** 3 frontend members
- **Focus:** Asset management, screen updates

**QA Daily Sync**
- **Time:** 11:00 AM (15 min)
- **Attendees:** 2 QA members
- **Focus:** Bug tracking, test coverage

---

## 🚨 Communication Protocol

### Slack Channels

| Channel | Purpose | Members |
|---------|---------|---------|
| #loud2race-general | Team announcements | All |
| #loud2race-dev | Technical discussions | All |
| #loud2race-standup | Daily standup reports | All |
| #loud2race-backend | Backend team only | 3 members |
| #loud2race-frontend | Frontend team only | 3 members |
| #loud2race-qa | QA team only | 2 members |
| #loud2race-devops | DevOps discussions | 1 member |

### Response Times

| Issue Type | Response Time | Owner |
|------------|---------------|-------|
| Blocker | 15 minutes | Team Lead |
| High Priority | 1 hour | Relevant Lead |
| Normal | 24 hours | Assignee |
| Info | 48 hours | Assignee |

### Code Review Process

1. Developer creates pull request
2. Request minimum 1 approval from team
3. CTO reviews security & architecture
4. Merge only after approval
5. Deploy to staging automatically

---

## 📊 Success Criteria

### Day 1 (COMPLETE)
✅ Authentication system working  
✅ All team assigned  
✅ Development environment ready  
✅ 20+ tests passing  

### Days 2-7
⏳ All backend endpoints (28+) implemented  
⏳ API tests passing  
⏳ Database queries optimized  
⏳ Response time <200ms  

### Days 8-14
⏳ Frontend screens complete (7)  
⏳ Real-time sync working  
⏳ Integration tests passing  
⏳ No critical bugs  

### Days 15-21
⏳ Load tests passing (1000+ users)  
⏳ Security audit complete  
⏳ Mobile platforms tested  
⏳ Ready for launch  

---

## 🎯 Role Assignment Template

**Fill this in with actual team member names:**

| Role | Name | Email | Phone | Slack |
|------|------|-------|-------|-------|
| Lead Backend | _____ | _____ | _____ | _____ |
| Senior Backend | _____ | _____ | _____ | _____ |
| QA/Test Backend | _____ | _____ | _____ | _____ |
| Lead GameMaker | _____ | _____ | _____ | _____ |
| GameMaker Multi | _____ | _____ | _____ | _____ |
| Mobile Specialist | _____ | _____ | _____ | _____ |
| QA Lead | _____ | _____ | _____ | _____ |
| Performance/Sec | _____ | _____ | _____ | _____ |
| DevOps Engineer | _____ | _____ | _____ | _____ |

---

## 🚀 Getting Started Checklist

**Each team member should:**
- [ ] Receive this document
- [ ] Read QUICK_START_SETUP.md
- [ ] Review DEVELOPMENT_ROADMAP.md
- [ ] Check your assigned files
- [ ] Set up local environment
- [ ] Join Slack channels
- [ ] Attend first standup (9:00 AM)
- [ ] Mark yourself available in project tool

---

## 📞 Emergency Contacts

**Project Manager/CTO:**  
📧 Email: [ASSIGN EMAIL]  
📱 Phone: [ASSIGN PHONE]  
⚡ Slack: @[USERNAME]  

**Backend Lead:**  
📧 Email: [ASSIGN EMAIL]  
📱 Phone: [ASSIGN PHONE]  

**DevOps Engineer (Infrastructure):**  
📧 Email: [ASSIGN EMAIL]  
📱 Phone: [ASSIGN PHONE]  

---

**Document Version:** 1.0  
**Last Updated:** February 4, 2026  
**Status:** 🟢 ACTIVE  

*All team members should read and acknowledge receipt of this document.*
