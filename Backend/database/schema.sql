-- Loud2Race PostgreSQL Database Schema
-- Version 1.0.0
-- Created: 2024

-- ===== USERS TABLE =====
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  language VARCHAR(10) DEFAULT 'en',
  avatar_url TEXT,
  bio TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);

-- ===== GAME SESSIONS TABLE =====
CREATE TABLE game_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id VARCHAR(50) NOT NULL UNIQUE,
  host_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  game_mode VARCHAR(20) NOT NULL CHECK (game_mode IN ('single', 'multiplayer')),
  word_category VARCHAR(50) NOT NULL,
  language VARCHAR(10) DEFAULT 'en',
  max_players INTEGER DEFAULT 4 CHECK (max_players >= 1 AND max_players <= 4),
  status VARCHAR(20) DEFAULT 'waiting' CHECK (status IN ('waiting', 'playing', 'finished')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  started_at TIMESTAMP,
  finished_at TIMESTAMP,
  total_rounds INTEGER DEFAULT 10
);

CREATE INDEX idx_game_sessions_status ON game_sessions(status);
CREATE INDEX idx_game_sessions_host ON game_sessions(host_id);

-- ===== GAME PLAYERS TABLE =====
CREATE TABLE game_players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  is_ready BOOLEAN DEFAULT false,
  position INTEGER DEFAULT 0,
  score INTEGER DEFAULT 0,
  final_placement INTEGER,
  words_correct INTEGER DEFAULT 0,
  words_incorrect INTEGER DEFAULT 0,
  accuracy_percentage DECIMAL(5, 2),
  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  left_at TIMESTAMP
);

CREATE INDEX idx_game_players_game ON game_players(game_id);
CREATE INDEX idx_game_players_player ON game_players(player_id);

-- ===== GAME ROUNDS TABLE =====
CREATE TABLE game_rounds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  round_number INTEGER NOT NULL,
  target_word VARCHAR(100) NOT NULL,
  word_category VARCHAR(50) NOT NULL,
  language VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_game_rounds_game ON game_rounds(game_id);

-- ===== WORD SUBMISSIONS TABLE =====
CREATE TABLE word_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  round_id UUID NOT NULL REFERENCES game_rounds(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  submitted_word VARCHAR(100) NOT NULL,
  target_word VARCHAR(100) NOT NULL,
  confidence DECIMAL(3, 2),
  is_correct BOOLEAN,
  response_time_ms INTEGER,
  audio_duration_ms INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_word_submissions_game ON word_submissions(game_id);
CREATE INDEX idx_word_submissions_player ON word_submissions(player_id);

-- ===== GAME RESULTS TABLE =====
CREATE TABLE game_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  game_id UUID NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  player_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  placement INTEGER NOT NULL,
  score INTEGER NOT NULL,
  total_time_ms INTEGER,
  accuracy DECIMAL(5, 2),
  words_per_minute INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_game_results_player ON game_results(player_id);
CREATE INDEX idx_game_results_game ON game_results(game_id);

-- ===== FRIENDS TABLE =====
CREATE TABLE friends (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  friend_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id, friend_id),
  CHECK (user_id < friend_id)
);

CREATE INDEX idx_friends_user ON friends(user_id);
CREATE INDEX idx_friends_friend ON friends(friend_id);

-- ===== FRIEND REQUESTS TABLE =====
CREATE TABLE friend_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  to_user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  responded_at TIMESTAMP
);

CREATE INDEX idx_friend_requests_from ON friend_requests(from_user_id);
CREATE INDEX idx_friend_requests_to ON friend_requests(to_user_id);
CREATE INDEX idx_friend_requests_status ON friend_requests(status);

-- ===== PLAYER STATISTICS TABLE =====
CREATE TABLE player_statistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  total_games INTEGER DEFAULT 0,
  total_wins INTEGER DEFAULT 0,
  total_losses INTEGER DEFAULT 0,
  total_score INTEGER DEFAULT 0,
  average_accuracy DECIMAL(5, 2),
  longest_win_streak INTEGER DEFAULT 0,
  current_win_streak INTEGER DEFAULT 0,
  total_words_spoken INTEGER DEFAULT 0,
  total_words_correct INTEGER DEFAULT 0,
  average_response_time_ms INTEGER,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_player_statistics_player ON player_statistics(player_id);

-- ===== LEADERBOARD VIEW =====
CREATE VIEW leaderboard AS
SELECT 
  ROW_NUMBER() OVER (ORDER BY total_score DESC) as rank,
  player_id,
  (SELECT username FROM users WHERE id = ps.player_id) as username,
  total_games,
  total_wins,
  total_losses,
  total_score,
  CASE WHEN total_games > 0 THEN (total_wins::FLOAT / total_games * 100)::DECIMAL(5, 2) ELSE 0 END as win_rate,
  average_accuracy
FROM player_statistics ps;

-- ===== AUDIT LOG TABLE =====
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  action VARCHAR(50) NOT NULL,
  table_name VARCHAR(50),
  record_id UUID,
  user_id UUID REFERENCES users(id),
  changes JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_action ON audit_logs(action);

-- ===== TRIGGERS FOR TIMESTAMPS =====
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_timestamp
BEFORE UPDATE ON users
FOR EACH ROW
EXECUTE FUNCTION update_timestamp();

-- ===== INITIAL DATA SEEDING =====
-- (Optional: Add test users and initial data)
-- INSERT INTO users (username, email, password_hash, language)
-- VALUES ('test_user', 'test@example.com', '$2a$10$...', 'en');
