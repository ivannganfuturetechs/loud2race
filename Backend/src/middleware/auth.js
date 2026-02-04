const jwt = require('jsonwebtoken');

/**
 * Authentication Middleware
 * Verifies JWT tokens and attaches user data to request
 */
const authenticate = (req, res, next) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'No token provided. Use Bearer token in Authorization header.'
        }
      });
    }

    const token = authHeader.slice(7); // Remove "Bearer " prefix

    // Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'default-secret-key'
    );

    // Attach user data to request object
    req.user = {
      userId: decoded.userId,
      email: decoded.email,
      username: decoded.username
    };

    console.log(`✅ Auth verified for user: ${decoded.username}`);
    next();

  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Token expired. Please login again.'
        }
      });
    }

    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Invalid token'
        }
      });
    }

    res.status(401).json({
      success: false,
      error: {
        code: 'UNAUTHORIZED',
        message: 'Authentication failed'
      }
    });
  }
};

/**
 * Optional Authentication Middleware
 * Attempts to authenticate but allows request to continue if token is invalid/missing
 * Useful for endpoints that work with or without authentication
 */
const optionalAuth = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.slice(7);
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'default-secret-key'
      );
      req.user = {
        userId: decoded.userId,
        email: decoded.email,
        username: decoded.username
      };
    }

    // Continue regardless of token validity
    next();

  } catch (error) {
    // Silently fail - allow request to continue without user data
    next();
  }
};

/**
 * Admin-only Middleware
 * Verifies user is an admin before allowing access
 * (Extended for future use)
 */
const adminOnly = (req, res, next) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'UNAUTHORIZED',
          message: 'Authentication required'
        }
      });
    }

    // TODO: Check if user has admin role in database
    // For now, this is a placeholder

    next();

  } catch (error) {
    res.status(403).json({
      success: false,
      error: {
        code: 'FORBIDDEN',
        message: 'Admin access required'
      }
    });
  }
};

module.exports = {
  authenticate,
  optionalAuth,
  adminOnly
};
