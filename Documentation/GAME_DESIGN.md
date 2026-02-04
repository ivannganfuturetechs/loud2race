# Loud2Race - Game Design Document

## 1. Game Overview

**Title:** Loud2Race
**Genre:** Voice-Controlled Racing Game
**Platforms:** iOS 13+, Android 8+
**Multiplayer:** Yes (2-4 players)
**Languages:** English, Cantonese, Mandarin (Expandable)

---

## 2. Core Gameplay Mechanics

### 2.1 Voice Recognition System
- **Input:** Player speaks a word displayed on screen
- **Processing:** Device captures audio → sends to speech-to-text API
- **Validation:** System checks if spoken word matches displayed word
- **Accuracy:** Requires ~80% match confidence to trigger acceleration
- **Response Time:** <500ms from speech end to car acceleration

### 2.2 Car Acceleration System
```
Word Spoken Correctly → Car accelerates forward
Word Spoken Incorrectly → Car maintains current speed
No Sound for 3 seconds → Car slightly decelerates
```

### 2.3 Win Conditions
**Single Player:**
- First car to cross finish line wins
- Time is recorded and saved

**Multiplayer:**
- First player car to cross finish line wins
- All players' times are recorded
- Results shown with rankings

---

## 3. Game Pages & Flows

### Page 1: Login/Home Screen
```
┌─────────────────────────────┐
│   LOUD2RACE LOGO            │
│                             │
│  [Login Button]             │
│  [Register Button]          │
│                             │
│  © 2026                     │
└─────────────────────────────┘
```

**After Login:**
```
┌──────────────────────────────┐
│  Welcome, [Username]!        │
│                              │
│  [Single Player]  [Friends]  │
│  [Multiplayer]               │
│                              │
│  [Settings] [Leaderboard]    │
└──────────────────────────────┘
```

### Page 2: Game Setup
```
┌──────────────────────────────┐
│  Select Word Category        │
│                              │
│  ☑ Animals    ☐ Food         │
│  ☐ Colors     ☐ Body Parts   │
│  ☐ Countries  ☐ Objects      │
│  ☐ Custom (Enter words)      │
│                              │
│  Select Language             │
│  ☑ English  ☐ Cantonese     │
│  ☐ Mandarin                  │
│                              │
│  [Play]  [Back]              │
└──────────────────────────────┘
```

### Page 3: Single Player Race
```
┌──────────────────────────────┐
│  Word: [APPLE]               │
│  Confidence: 85%             │
│                              │
│  [Track with 4 cars racing]  │
│  Player Car (Blue)    [===>] │
│  AI Car 1 (Red)       [==>]  │
│  AI Car 2 (Green)     [=>]   │
│  AI Car 3 (Yellow)    [=>]   │
│                              │
│  Time: 01:23                 │
│  [Pause]                     │
└──────────────────────────────┘

Win Screen:
┌──────────────────────────────┐
│  🏆 YOU WIN! 🏆              │
│                              │
│  Time: 01:45                 │
│  Accuracy: 92%               │
│  Words: 18/20 correct        │
│                              │
│  [Replay] [Home] [Share]     │
└──────────────────────────────┘
```

### Page 4: Multiplayer Lobby
```
Create Room:
┌──────────────────────────────┐
│  Create Game Room            │
│  Room ID: [auto-generated]   │
│                              │
│  Select Word Category        │
│  ☑ Animals  ☐ Food           │
│  ☐ Custom                    │
│                              │
│  Select Language             │
│  ☑ English  ☐ Cantonese     │
│                              │
│  Invite Friends:             │
│  ☑ Friend 1  ☐ Friend 2     │
│  ☐ Friend 3                  │
│                              │
│  [Create]  [Cancel]          │
└──────────────────────────────┘

Room Waiting:
┌──────────────────────────────┐
│  Room ID: L2R-12345          │
│  Players: 1/4                │
│                              │
│  [You] Ready ✓               │
│  [Waiting] ☐ Friend1         │
│  [Waiting] ☐ Friend2         │
│                              │
│  [Ready]  [Leave]            │
└──────────────────────────────┘

Multiplayer Race:
Same as single player but with 4 player cars
Instead of AI cars
```

### Page 5: Friends List
```
┌──────────────────────────────┐
│  Friends (5)                 │
│                              │
│  ✓ Friend1 (Online)          │
│  ✓ Friend2 (Online)          │
│  ✗ Friend3 (Offline)         │
│  ✓ Friend4 (In Game)         │
│  ✓ Friend5 (Online)          │
│                              │
│  [Add Friend]  [Search]      │
│                              │
│  Long press to:              │
│  [Play with] [Profile]       │
│  [Remove]                    │
└──────────────────────────────┘
```

---

## 4. AI Behavior (Single Player)

### AI Difficulty Levels
**Easy:**
- Gets 60% of words correct
- Slower acceleration
- Predictable patterns

**Medium:**
- Gets 75% of words correct
- Normal acceleration
- Mix of strategies

**Hard:**
- Gets 90% of words correct
- Faster acceleration
- Unpredictable patterns

### AI Word Simulation
- AI doesn't actually speak
- System randomly decides if "word correct" based on difficulty
- Creates realistic racing experience

---

## 5. Word System

### Word Categories
**Animals:**
- Dog, Cat, Lion, Tiger, Elephant, Monkey, Bird, Fish, Snake, Bear, etc.

**Food:**
- Apple, Banana, Pizza, Burger, Chicken, Sushi, Bread, Milk, etc.

**Colors:**
- Red, Blue, Green, Yellow, Orange, Purple, Black, White, etc.

**Body Parts:**
- Head, Hand, Foot, Eye, Nose, Mouth, Ear, Arm, Leg, etc.

**Countries:**
- USA, China, Japan, Germany, France, Brazil, India, Canada, etc.

**Objects:**
- Car, Table, Chair, Door, Window, Phone, Computer, etc.

**Custom:**
- Player enters any word they want

### Word Difficulty Progression
- Early levels: Simple 5-letter words
- Mid levels: 8-letter words
- Late levels: 10+ letter words, compound words

---

## 6. Scoring & Rewards

### Single Player Scoring
```
Finish Time: 1:30 → 100 points
Accuracy: 95% → 95 points
AI Difficulty: Hard → 50 bonus points
Total: 245 points
```

### Multiplayer Scoring
- Winner: 150 points
- 2nd place: 100 points
- 3rd place: 75 points
- 4th place: 50 points

### Achievements
- **First Win:** Win 1 game
- **Speed Racer:** Win under 1:30
- **Perfect Score:** 100% word accuracy
- **Linguistic Master:** Play 50 games in different languages
- **Social Butterfly:** Play with 10 different friends

---

## 7. Technical Requirements

### Voice Recognition
- **Latency:** <500ms
- **Accuracy:** 80%+ confidence
- **Supported Formats:** WAV, MP3
- **Sample Rate:** 16kHz preferred

### Multiplayer Sync
- **Tick Rate:** 60 FPS
- **Network Latency:** Tolerate <200ms
- **Message Rate:** 60 messages/second
- **Compression:** Use delta compression for car positions

### Performance Targets
- **FPS:** 60 FPS minimum
- **Memory:** <200MB mobile
- **Battery:** <5% battery/hour
- **Data:** <1MB per game match

---

## 8. Monetization (Optional)

- **Free to Play** with optional cosmetics
- **Cosmetics:** Custom car skins, trails, sound effects
- **Ad Support:** Optional ads for rewards
- **Season Pass:** Monthly exclusive items

---

## 9. Localization

### Supported Languages
1. **English** - Full support
2. **Cantonese** - Full support
3. **Mandarin** - Full support
4. **Future:** Spanish, French, Japanese, Korean

### RTL Languages
- Support added for future Arabic/Hebrew support

---

## 10. Future Features

- **Seasonal Events:** Limited-time word categories
- **Tournaments:** Ranked competitive play
- **Clans:** Player groups for tournaments
- **Voice Chat:** Optional in-game communication
- **Custom Games:** Players create word lists
- **Replays:** Watch game replays
- **Statistics:** Detailed player stats and progress

---

**Document Version:** 1.0
**Last Updated:** February 4, 2026
