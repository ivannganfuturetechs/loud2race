const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

/**
 * User Registration Controller
 * POST /api/v1/auth/register
 */
exports.register = async (req, res) => {
  try {
    const { username, email, password, language = 'en' } = req.body;

    // Validation
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_INPUT',
          message: 'Username, email, and password are required'
        }
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_INPUT',
          message: 'Invalid email format'
        }
      });
    }

    // Validate password length (minimum 6 characters)
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_INPUT',
          message: 'Password must be at least 6 characters long'
        }
      });
    }

    // Check if username already exists
    const usernameExists = await db.query(
      'SELECT id FROM users WHERE username = $1',
      [username.toLowerCase()]
    );

    if (usernameExists.rows.length > 0) {
      return res.status(409).json({
        success: false,
        error: {
          code: 'INVALID_INPUT',
          message: 'Username already taken'
        }
      });
    }

    // Check if email already exists
    const emailExists = await db.query(
      'SELECT id FROM users WHERE email = $1',
      [email.toLowerCase()]
    );

    if (emailExists.rows.length > 0) {
      return res.status(409).json({
        success: false,
        error: {
          code: 'INVALID_INPUT',
          message: 'Email already registered'
        }
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Insert user into database
    const result = await db.query(
      `INSERT INTO users (username, email, password_hash, language, created_at, updated_at, is_active)
       VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, true)
       RETURNING id, username, email, language, created_at`,
      [username.toLowerCase(), email.toLowerCase(), passwordHash, language]
    );

    const user = result.rows[0];

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, username: user.username },
      process.env.JWT_SECRET || 'default-secret-key',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.status(201).json({
      success: true,
      data: {
        userId: user.id,
        username: user.username,
        email: user.email,
        language: user.language,
        createdAt: user.created_at,
        token,
        expiresIn: process.env.JWT_EXPIRE || '7d'
      }
    });

    console.log(`✅ New user registered: ${username} (${user.id})`);

  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Registration failed. Please try again.'
      }
    });
  }
};

/**
 * User Login Controller
 * POST /api/v1/auth/login
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'INVALID_INPUT',
          message: 'Email and password are required'
        }
      });
    }

    // Find user by email
    const result = await db.query(
      'SELECT id, username, email, password_hash, language, is_active, last_login FROM users WHERE email = $1',
      [email.toLowerCase()]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Invalid email or password'
        }
      });
    }

    const user = result.rows[0];

    // Check if user is active
    if (!user.is_active) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Account is inactive'
        }
      });
    }

    // Verify password
    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Invalid email or password'
        }
      });
    }

    // Update last_login timestamp
    await db.query(
      'UPDATE users SET last_login = CURRENT_TIMESTAMP WHERE id = $1',
      [user.id]
    );

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, username: user.username },
      process.env.JWT_SECRET || 'default-secret-key',
      { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );

    res.json({
      success: true,
      data: {
        userId: user.id,
        username: user.username,
        email: user.email,
        language: user.language,
        lastLogin: user.last_login,
        token,
        expiresIn: process.env.JWT_EXPIRE || '7d'
      }
    });

    console.log(`✅ User logged in: ${user.username} (${user.id})`);

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Login failed. Please try again.'
      }
    });
  }
};

/**
 * User Logout Controller
 * POST /api/v1/auth/logout
 * Note: JWT tokens are stateless, logout just removes token from client
 */
exports.logout = async (req, res) => {
  try {
    // Optional: Add token to blacklist in Redis for immediate invalidation
    // For now, we rely on token expiration
    
    res.json({
      success: true,
      message: 'Logged out successfully'
    });

    console.log(`✅ User logged out`);

  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Logout failed'
      }
    });
  }
};

/**
 * Verify Token Controller (Helper)
 * Used by middleware and frontend to verify token validity
 */
exports.verifyToken = async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'No token provided'
        }
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'default-secret-key'
    );

    res.json({
      success: true,
      data: {
        userId: decoded.userId,
        username: decoded.username,
        email: decoded.email,
        valid: true
      }
    });

  } catch (error) {
    res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Invalid or expired token'
      }
    });
  }
};

/**
 * Get Current User Profile Controller
 * GET /api/v1/auth/me (requires authentication)
 */
exports.getCurrentUser = async (req, res) => {
  try {
    // req.user is set by authentication middleware
    const userId = req.user.userId;

    const result = await db.query(
      'SELECT id, username, email, language, avatar_url, bio, created_at, last_login FROM users WHERE id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'User not found'
        }
      });
    }

    const user = result.rows[0];

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: 'Failed to fetch user profile'
      }
    });
  }
};
