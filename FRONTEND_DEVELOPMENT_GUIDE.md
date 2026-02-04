# Loud2Race Frontend Development Guide

## GameMaker Studio 2 Setup

### Project Configuration
- **Engine:** GameMaker Studio 2 (LTS or latest)
- **Platforms:** iOS, Android
- **Resolution:** 1080x1920 (portrait)
- **Target FPS:** 60
- **Color Space:** Linear

### Directory Structure
```
Frontend/GameMaker/
├── sprites/              # Graphics assets
│   ├── cars/            # Car sprites (4 colors)
│   ├── ui/              # UI buttons, backgrounds
│   ├── effects/         # Animations, particles
│   └── words/           # Word display assets
├── sounds/              # Audio files
│   ├── effects/         # Game sound effects
│   ├── music/           # Background music
│   └── ui/              # UI click sounds
├── scripts/             # GML code
│   ├── net/             # HTTP & WebSocket networking
│   ├── ui/              # UI controller scripts
│   ├── game/            # Game logic scripts
│   └── utils/           # Helper functions
├── objects/             # GameMaker objects
│   ├── obj_manager      # Game manager
│   ├── obj_player       # Player car object
│   ├── obj_ui           # UI elements
│   └── obj_net          # Network handler
├── rooms/               # Game scenes/rooms
│   ├── rm_login         # Login/Register screen
│   ├── rm_home          # Main menu
│   ├── rm_setup         # Game setup (category, language)
│   ├── rm_single        # Single player race
│   ├── rm_multiplayer   # Multiplayer lobby
│   ├── rm_game          # Active multiplayer game
│   └── rm_friends       # Friends list
└── Assets/              # External assets folder
    ├── images/          # Additional images
    ├── audio/           # Additional audio
    └── data/            # JSON configs, word lists
```

---

## 5 Game Pages Implementation

### Page 1: Login / Register
**Room:** `rm_login`

**UI Components:**
- Logo/Title at top
- Username input field
- Email input field
- Password input field
- Language dropdown (EN, 粵語, 中文)
- "Login" button
- "Register" button
- "Forgot Password?" link (optional)

**Functionality:**
```gml
// Login button click
http_post_string(
  "http://localhost:3000/api/v1/auth/login",
  json_stringify({ email: email_input, password: password_input })
);

// Registration button click
http_post_string(
  "http://localhost:3000/api/v1/auth/register",
  json_stringify({ 
    username: username_input, 
    email: email_input, 
    password: password_input,
    language: language_selected
  })
);
```

**Success:** Save JWT token, navigate to `rm_home`
**Error:** Display error message

---

### Page 2: Home / Game Mode Selection
**Room:** `rm_home`

**UI Components:**
- Player username and avatar at top
- "Single Player" button (large)
- "Multiplayer" button (large)
- "Friends" button (with friend count)
- "Leaderboard" button (with rank display)
- "Settings" button (optional)
- "Logout" button

**Functionality:**
```gml
// Single Player button
room_goto(rm_setup);
game_mode = "single";

// Multiplayer button
room_goto(rm_setup);
game_mode = "multiplayer";

// Friends button
room_goto(rm_friends);

// Leaderboard button
http_get("http://localhost:3000/api/v1/leaderboard/global");
```

---

### Page 3: Game Setup
**Room:** `rm_setup`

**UI Components:**
- Game Mode display (Single/Multiplayer)
- Word Category selector:
  - Animals
  - Food
  - Colors
  - Body Parts
  - Countries
  - Objects
  - Custom
- Language selector (EN, 粵語, 中文)
- Player name input (for custom category)
- "Play" button

**Functionality:**
```gml
// For Single Player
if game_mode = "single" {
  http_post_string(
    "http://localhost:3000/api/v1/games/create",
    json_stringify({
      roomName: player_name + "'s Game",
      gameMode: "single",
      wordCategory: selected_category,
      language: selected_language,
      maxPlayers: 1
    })
  );
  room_goto(rm_single);
}

// For Multiplayer
if game_mode = "multiplayer" {
  http_post_string(
    "http://localhost:3000/api/v1/games/create",
    json_stringify({
      roomName: player_name + "'s Room",
      gameMode: "multiplayer",
      wordCategory: selected_category,
      language: selected_language,
      maxPlayers: 4
    })
  );
  room_goto(rm_multiplayer);
}
```

---

### Page 4: Single Player Race
**Room:** `rm_single`

**Game Layout:**
```
┌──────────────────────────┐
│  Score: 1500  Time: 45s  │
├──────────────────────────┤
│                          │
│    🔴  🟠  🟡  🟢        │  <- 4 Cars (player + 3 AI)
│                          │
│  ========== [Goal] ===   │  <- Progress bars
│                          │
├──────────────────────────┤
│    Say: "APPLE"          │  <- Target word
│    [Listening...]        │  <- Status indicator
│    ✓ Correct! +50 pts    │  <- Feedback
└──────────────────────────┘
```

**Objects:**
- `obj_player` - Player's car
- `obj_ai_car` (x3) - AI controlled cars
- `obj_word_display` - Shows current word
- `obj_mic_indicator` - Voice input indicator
- `obj_hud` - Score, time, position

**AI Behavior:**
```gml
// AI difficulty levels
if difficulty = "easy" {
  ai_accuracy = 0.60;  // 60% correct
  ai_speed = 0.8;
} else if difficulty = "medium" {
  ai_accuracy = 0.75;  // 75% correct
  ai_speed = 1.0;
} else if difficulty = "hard" {
  ai_accuracy = 0.90;  // 90% correct
  ai_speed = 1.2;
}

// AI speaks word
if random(1) < ai_accuracy {
  ai_position += 50;  // Correct word = advance
} else {
  ai_position += 0;   // Wrong word = no movement
}
```

**Win Condition:**
- First car to reach goal (100% progress) wins
- Game ends, show results screen

---

### Page 5: Multiplayer Lobby
**Room:** `rm_multiplayer`

**UI Components:**
- Room info (Room ID, Category, Language)
- Player list:
  - Player 1 (Host) - Ready ✓
  - Player 2 - Waiting...
  - Player 3 - (empty slot)
  - Player 4 - (empty slot)
- "Ready" toggle button (becomes "Start Game" for host)
- "Leave Room" button
- Share code / Invite friends option

**Functionality:**
```gml
// WebSocket: Join game
socket_send({
  event: "join-game",
  gameId: room_id,
  playerId: player_id,
  username: player_name
});

// WebSocket: Player ready
socket_send({
  event: "player-ready",
  gameId: room_id,
  playerId: player_id,
  ready: true
});

// WebSocket: Receive player-joined event
socket_on("player-joined", function(data) {
  update_player_list(data);
});

// Start game (host only)
http_post_string(
  "http://localhost:3000/api/v1/games/" + room_id + "/start",
  "{}"
);
```

**WebSocket Events:**
```
Receive: "player-joined"      -> Update player list
Receive: "game-started"       -> Navigate to rm_game
Receive: "player-left"        -> Remove from list
Send: "player-ready"
Send: "join-game"
```

---

### Page 6: Active Multiplayer Game
**Room:** `rm_game`

**Game Layout:**
```
┌────────────────────────────────┐
│  Score: 1500  Time: 45s        │
│  Players: 2/4                  │
├────────────────────────────────┤
│ Player1: ═══════════════ 80%   │
│ You:     ════════════ 65%      │
│ Player2: ═════════════════ 75% │
│          (spectating)          │
├────────────────────────────────┤
│    Say: "BANANA"               │
│    🎤 [Listening...]           │
│    Voice confidence: 87%       │
├────────────────────────────────┤
│ Chat (optional):               │
│ Player1: GG!                   │
│ You: Thanks!                   │
└────────────────────────────────┘
```

**Real-time Synchronization:**
```gml
// 60 FPS position updates via WebSocket
socket_send({
  event: "position-update",
  gameId: game_id,
  playerId: player_id,
  position: player_progress,
  progress: player_progress_percent
});

// Receive position updates from other players
socket_on("position-update", function(data) {
  player[data.playerId].position = data.position;
  update_progress_bar(data.playerId);
});

// Submit spoken word
socket_send({
  event: "submit-word",
  gameId: game_id,
  playerId: player_id,
  username: player_name,
  submittedWord: "banana",
  isCorrect: true,
  confidence: 0.87
});

// Receive word submission from others
socket_on("word-submitted", function(data) {
  if data.isCorrect {
    show_feedback(data.username + " said " + data.submittedWord);
  }
});
```

**Voice Input:**
```gml
// Start listening for voice
audio_start_recording();

// Stop and send audio
audio_stop_recording();
audio_save("temp_audio.wav");

// Send to backend for speech-to-text
var form = http_get_file("audio.wav");
http_post_string(
  "http://localhost:3000/api/v1/words/validate",
  json_stringify({
    audioData: form,
    targetWord: current_word,
    gameId: game_id
  })
);
```

**Win Condition:**
```gml
// First player to 100% progress wins
if player_progress >= 100 {
  game_state = "finished";
  socket_send({ event: "game-finish", gameId: game_id, results: results });
  show_results_screen();
}
```

---

### Page 7: Friends List (Bonus)
**Room:** `rm_friends`

**UI Components:**
- "Add Friend" button
- Friend list:
  - Friend name - Online 🟢 / Last seen: 2h ago 🔴
  - "Invite to Game" button per friend
- "Pending Requests" section:
  - Friend request - Accept / Reject buttons

**Functionality:**
```gml
// Get friends list
http_get("http://localhost:3000/api/v1/friends/list?userId=" + player_id);

// Add friend
http_post_string(
  "http://localhost:3000/api/v1/friends/add",
  json_stringify({ fromUserId: player_id, toUserId: friend_id })
);

// Invite friend to game
socket_send({
  event: "invite-friend",
  fromUserId: player_id,
  toUserId: friend_id,
  roomId: room_id
});
```

---

## Network Implementation

### HTTP Requests (REST API)
```gml
// Generic HTTP request wrapper
function api_request(method, endpoint, data = "") {
  var url = "http://localhost:3000/api/v1" + endpoint;
  var headers = ds_map_create();
  headers[? "Authorization"] = "Bearer " + global.jwt_token;
  headers[? "Content-Type"] = "application/json";
  
  if method = "GET" {
    return http_get_file(url, "");
  } else if method = "POST" {
    return http_post_string(url, data, headers);
  } else if method = "PUT" {
    return http_post_string(url, data, headers);
  }
}

// Handle HTTP responses
function http_response_handler(async_load) {
  if async_load[? "type"] = "complete" {
    var response = json_parse(async_load[? "result"]);
    
    if response.success {
      return response.data;
    } else {
      show_error(response.error.message);
      return null;
    }
  }
}
```

### WebSocket (Socket.IO)
```gml
// Initialize WebSocket connection
socket_client_create("ws://localhost:3000");

// Send event
function socket_send(data) {
  socket_client_send(json_stringify(data));
}

// Receive events
function socket_on(event_name, callback) {
  // Listen for specific event
  // Implementation depends on Socket.IO library
}

// Handle disconnection
socket_client_on_disconnect = function() {
  show_message("Connection lost. Reconnecting...");
  socket_client_create("ws://localhost:3000");
};
```

---

## Audio & Voice Input

### Microphone Access (Mobile)
```gml
// Request microphone permission (iOS/Android)
if not audio_microphone_permission_check() {
  audio_microphone_permission_request();
}

// Start recording
function start_listening() {
  audio_recording = audio_start_recording(40000); // 40kHz
  is_listening = true;
  listen_start_time = current_time;
}

// Stop recording and get audio data
function stop_listening() {
  is_listening = false;
  var audio_data = audio_stop_recording(audio_recording);
  return audio_data;
}

// Check for silence (3 seconds = auto-stop)
if is_listening and (current_time - listen_start_time) > 3000 {
  stop_listening();
  submit_audio();
}
```

---

## Performance Optimization

### Targets
- **60 FPS** on mobile devices
- **<100ms** WebSocket latency
- **<50MB** app size
- **<50MB** memory usage

### Tips
1. Use sprite atlases for UI
2. Pool object instances
3. Cache HTTP responses
4. Optimize audio files (MP3, 128kbps)
5. Use delta compression for position updates

---

## Testing Checklist

- [ ] Login/Register works
- [ ] Game modes accessible
- [ ] Single player AI working
- [ ] Multiplayer room creation/joining
- [ ] Voice input recognition working
- [ ] Real-time position sync (60 FPS)
- [ ] Win conditions triggering correctly
- [ ] Friends list functionality
- [ ] Leaderboard loading and display
- [ ] Reconnection on network loss
- [ ] Performance on low-end devices

---

## Build & Distribution

### iOS Build
```
In GameMaker:
1. Set target to iOS
2. Configure signing certificates
3. Set bundle identifier
4. Build and submit to App Store
```

### Android Build
```
In GameMaker:
1. Set target to Android
2. Configure keystore
3. Set package name
4. Build APK
5. Upload to Google Play Store
```

---

## Next Steps

1. Create login room (rm_login)
2. Create home room (rm_home)
3. Create game setup room (rm_setup)
4. Implement single player game (rm_single)
5. Implement multiplayer lobby (rm_multiplayer)
6. Implement active multiplayer game (rm_game)
7. Add voice input integration
8. Optimize performance
9. Test on actual devices
10. Submit to app stores
