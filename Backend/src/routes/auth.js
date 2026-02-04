const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authenticate } = require('../middleware/auth');

/**
 * POST /api/v1/auth/register
 * Register new user
 * Body: { username, email, password, language }
 */
router.post('/register', authController.register);

/**
 * POST /api/v1/auth/login
 * Login user
 * Body: { email, password }
 */
router.post('/login', authController.login);

/**
 * POST /api/v1/auth/logout
 * Logout user
 */
router.post('/logout', authController.logout);

/**
 * GET /api/v1/auth/me
 * Get current authenticated user profile
 * Requires: Authorization header with Bearer token
 */
router.get('/me', authenticate, authController.getCurrentUser);

/**
 * POST /api/v1/auth/verify
 * Verify if token is valid
 * Requires: Authorization header with Bearer token
 */
router.post('/verify', authController.verifyToken);

module.exports = router;
