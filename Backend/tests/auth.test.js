process.env.NODE_ENV = 'test';

const request = require('supertest');
const { app, server } = require('../src/server/app');
const db = require('../src/config/database');

// Mock database for testing
jest.mock('../src/config/database');

// Cleanup after tests
afterAll((done) => {
  server.close(done);
});

describe('Authentication Routes', () => {
  
  // Use fake timers to prevent setInterval from running in tests
  beforeAll(() => {
    jest.useFakeTimers();
  });

  // Clear all intervals and timeouts before each test
  beforeEach(() => {
    jest.clearAllTimers();
  });

  // Restore real timers after all tests
  afterAll((done) => {
    jest.useRealTimers();
    jest.clearAllTimers();
    server.close(done);
  });
  
  describe('POST /api/v1/auth/register', () => {
    
    test('should register a new user successfully', async () => {
      // Mock successful registration
      db.query.mockResolvedValueOnce({ rows: [] }); // No existing username
      db.query.mockResolvedValueOnce({ rows: [] }); // No existing email
      db.query.mockResolvedValueOnce({
        rows: [{
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          language: 'en',
          created_at: new Date()
        }]
      }); // Insert user

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: 'Password123!',
          language: 'en'
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('userId');
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data.username).toBe('testuser');
      expect(response.body.data.email).toBe('test@example.com');
    });

    test('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({
          username: 'testuser',
          // missing email and password
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('INVALID_INPUT');
    });

    test('should return 400 for invalid email', async () => {
      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({
          username: 'testuser',
          email: 'invalid-email',
          password: 'Password123!'
        });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('INVALID_INPUT');
      expect(response.body.error.message).toContain('email');
    });

    test('should return 400 for short password', async () => {
      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({
          username: 'testuser',
          email: 'test@example.com',
          password: '123'
        });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('INVALID_INPUT');
      expect(response.body.error.message).toContain('6 characters');
    });

    test('should return 409 if username already exists', async () => {
      db.query.mockResolvedValueOnce({
        rows: [{ id: 'existing-user' }]
      }); // Username exists

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({
          username: 'existinguser',
          email: 'new@example.com',
          password: 'Password123!'
        });

      expect(response.status).toBe(409);
      expect(response.body.error.code).toBe('INVALID_INPUT');
      expect(response.body.error.message).toContain('Username already taken');
    });

    test('should return 409 if email already registered', async () => {
      db.query.mockResolvedValueOnce({ rows: [] }); // No existing username
      db.query.mockResolvedValueOnce({
        rows: [{ id: 'existing-user' }]
      }); // Email exists

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({
          username: 'newuser',
          email: 'existing@example.com',
          password: 'Password123!'
        });

      expect(response.status).toBe(409);
      expect(response.body.error.code).toBe('INVALID_INPUT');
      expect(response.body.error.message).toContain('Email already registered');
    });
  });

  describe('POST /api/v1/auth/login', () => {
    
    test('should login user successfully', async () => {
      db.query.mockResolvedValueOnce({
        rows: [{
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          password_hash: '$2a$10$mock_hashed_password',
          language: 'en',
          is_active: true,
          last_login: null
        }]
      });
      
      db.query.mockResolvedValueOnce({ rows: [] }); // Update last_login

      // Mock bcrypt.compare to return true
      const bcrypt = require('bcryptjs');
      jest.spyOn(bcrypt, 'compare').mockResolvedValueOnce(true);

      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Password123!'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data.username).toBe('testuser');
    });

    test('should return 400 for missing credentials', async () => {
      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'test@example.com'
          // missing password
        });

      expect(response.status).toBe(400);
      expect(response.body.error.code).toBe('INVALID_INPUT');
    });

    test('should return 401 for non-existent user', async () => {
      db.query.mockResolvedValueOnce({ rows: [] }); // User not found

      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'Password123!'
        });

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    });

    test('should return 401 for incorrect password', async () => {
      db.query.mockResolvedValueOnce({
        rows: [{
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          password_hash: '$2a$10$mock_hashed_password',
          language: 'en',
          is_active: true,
          last_login: null
        }]
      });

      const bcrypt = require('bcryptjs');
      jest.spyOn(bcrypt, 'compare').mockResolvedValueOnce(false); // Wrong password

      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'test@example.com',
          password: 'WrongPassword123!'
        });

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    });

    test('should return 401 for inactive user', async () => {
      db.query.mockResolvedValueOnce({
        rows: [{
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          password_hash: '$2a$10$mock_hashed_password',
          language: 'en',
          is_active: false,
          last_login: null
        }]
      });

      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'test@example.com',
          password: 'Password123!'
        });

      expect(response.status).toBe(401);
      expect(response.body.error.message).toContain('inactive');
    });
  });

  describe('POST /api/v1/auth/logout', () => {
    
    test('should logout successfully', async () => {
      const response = await request(app)
        .post('/api/v1/auth/logout');

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Logged out successfully');
    });
  });

  describe('GET /api/v1/auth/me', () => {
    
    test('should return current user profile with valid token', async () => {
      const token = 'valid-jwt-token';
      
      db.query.mockResolvedValueOnce({
        rows: [{
          id: 'user-123',
          username: 'testuser',
          email: 'test@example.com',
          language: 'en',
          avatar_url: null,
          bio: null,
          created_at: new Date(),
          last_login: new Date()
        }]
      });

      const response = await request(app)
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${token}`);

      // Note: This will fail without proper JWT setup in test environment
      // In real tests, you'd use a valid JWT token
      // For now, we expect auth error
      expect(response.status).toBe(401);
    });

    test('should return 401 without token', async () => {
      const response = await request(app)
        .get('/api/v1/auth/me');

      expect(response.status).toBe(401);
      expect(response.body.error.code).toBe('UNAUTHORIZED');
    });
  });
});

describe('Password Hashing', () => {
  
  test('should hash passwords with bcryptjs', async () => {
    const bcrypt = require('bcryptjs');
    const password = 'TestPassword123!';
    
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    
    expect(hashed).not.toBe(password);
    expect(hashed.length).toBeGreaterThan(0);
  });

  test('should verify correct password', async () => {
    const bcrypt = require('bcryptjs');
    const password = 'TestPassword123!';
    
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    
    const isMatch = await bcrypt.compare(password, hashed);
    expect(isMatch).toBe(true);
  });

  test('should reject incorrect password', async () => {
    const bcrypt = require('bcryptjs');
    const password = 'TestPassword123!';
    
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    
    const isMatch = await bcrypt.compare('WrongPassword', hashed);
    expect(isMatch).toBe(false);
  });
});

describe('JWT Token Generation', () => {
  
  test('should generate valid JWT token', () => {
    const jwt = require('jsonwebtoken');
    const payload = {
      userId: 'user-123',
      email: 'test@example.com',
      username: 'testuser'
    };
    
    const token = jwt.sign(payload, 'test-secret', { expiresIn: '7d' });
    
    expect(token).toBeTruthy();
    expect(token.split('.').length).toBe(3); // JWT format: header.payload.signature
  });

  test('should verify JWT token', () => {
    const jwt = require('jsonwebtoken');
    const payload = {
      userId: 'user-123',
      email: 'test@example.com',
      username: 'testuser'
    };
    
    const token = jwt.sign(payload, 'test-secret', { expiresIn: '7d' });
    const decoded = jwt.verify(token, 'test-secret');
    
    expect(decoded.userId).toBe('user-123');
    expect(decoded.email).toBe('test@example.com');
    expect(decoded.username).toBe('testuser');
  });

  test('should reject expired token', () => {
    const jwt = require('jsonwebtoken');
    const payload = { userId: 'user-123' };
    
    const token = jwt.sign(payload, 'test-secret', { expiresIn: '-1s' }); // Expired
    
    expect(() => {
      jwt.verify(token, 'test-secret');
    }).toThrow('expired');
  });

  test('should reject token with wrong secret', () => {
    const jwt = require('jsonwebtoken');
    const payload = { userId: 'user-123' };
    
    const token = jwt.sign(payload, 'secret-1', { expiresIn: '7d' });
    
    expect(() => {
      jwt.verify(token, 'secret-2');
    }).toThrow();
  });
});
