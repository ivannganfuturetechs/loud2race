/**
 * Socket.IO WebSocket Configuration
 * Handles real-time multiplayer synchronization
 */

module.exports = (io) => {
  // Store active games and players
  const activeGames = {};
  const playerSockets = {};

  io.on('connection', (socket) => {
    console.log(`[WebSocket] New client connected: ${socket.id}`);

    /**
     * Client joins a game room
     * Emits: player-joined (to other players)
     */
    socket.on('join-game', (data) => {
      const { gameId, playerId, username } = data;
      
      socket.join(gameId);
      playerSockets[socket.id] = { gameId, playerId, username };
      
      if (!activeGames[gameId]) {
        activeGames[gameId] = { players: [] };
      }
      activeGames[gameId].players.push({ 
        socketId: socket.id, 
        playerId, 
        username,
        joinedAt: new Date()
      });

      // Notify other players
      io.to(gameId).emit('player-joined', {
        playerId,
        username,
        totalPlayers: activeGames[gameId].players.length
      });

      console.log(`[Game ${gameId}] Player ${username} joined`);
    });

    /**
     * Game starts
     * Emits: game-started (to all players)
     */
    socket.on('game-start', (data) => {
      const { gameId, words, timeLimit } = data;
      
      io.to(gameId).emit('game-started', {
        gameId,
        words,
        timeLimit,
        startTime: new Date().getTime()
      });

      console.log(`[Game ${gameId}] Game started`);
    });

    /**
     * Real-time position update (60 times per second)
     * Emits: position-update (to other players)
     */
    socket.on('position-update', (data) => {
      const { gameId, playerId, position, progress } = data;
      
      // Broadcast to other players in the game
      socket.to(gameId).emit('position-update', {
        playerId,
        position,
        progress,
        timestamp: new Date().getTime()
      });
    });

    /**
     * Player submits a word
     * Emits: word-submitted (to all players)
     */
    socket.on('submit-word', (data) => {
      const { gameId, playerId, username, submittedWord, isCorrect, confidence } = data;
      
      io.to(gameId).emit('word-submitted', {
        playerId,
        username,
        submittedWord,
        isCorrect,
        confidence,
        timestamp: new Date().getTime()
      });

      console.log(`[Game ${gameId}] Player ${username} submitted: ${submittedWord} (${isCorrect ? 'correct' : 'incorrect'})`);
    });

    /**
     * Player is typing/speaking
     * Emits: player-typing (to other players)
     */
    socket.on('player-typing', (data) => {
      const { gameId, playerId, username } = data;
      
      socket.to(gameId).emit('player-typing', {
        playerId,
        username
      });
    });

    /**
     * Game finishes
     * Emits: game-finished (to all players)
     */
    socket.on('game-finish', (data) => {
      const { gameId, results } = data;
      
      io.to(gameId).emit('game-finished', {
        gameId,
        results,
        finishedAt: new Date().getTime()
      });

      // Clean up game data
      delete activeGames[gameId];

      console.log(`[Game ${gameId}] Game finished`);
    });

    /**
     * Player disconnects
     * Emits: player-left (to other players)
     */
    socket.on('disconnect', () => {
      const playerData = playerSockets[socket.id];
      
      if (playerData) {
        const { gameId, playerId, username } = playerData;
        
        if (activeGames[gameId]) {
          activeGames[gameId].players = activeGames[gameId].players.filter(
            p => p.socketId !== socket.id
          );
        }

        io.to(gameId).emit('player-left', {
          playerId,
          username,
          remainingPlayers: activeGames[gameId]?.players.length || 0
        });

        delete playerSockets[socket.id];
        console.log(`[Game ${gameId}] Player ${username} left`);
      }
      
      console.log(`[WebSocket] Client disconnected: ${socket.id}`);
    });

    /**
     * Error handling
     */
    socket.on('error', (error) => {
      console.error(`[WebSocket] Error: ${error}`);
    });
  });

  // Periodic health check (every 30 seconds) - skip during testing
  if (process.env.NODE_ENV !== 'test') {
    setInterval(() => {
      const activeGameCount = Object.keys(activeGames).length;
      const totalPlayers = Object.keys(playerSockets).length;
      console.log(`[Health Check] Active games: ${activeGameCount}, Connected players: ${totalPlayers}`);
    }, 30000);
  }
};
