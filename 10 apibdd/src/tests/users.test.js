const request = require('supertest');
const app = require('../index');
const pool = require('../config/database');

beforeAll(async () => {
  // Create the users table before running tests
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
});

afterAll(async () => {
  // Clean up the database after tests
  await pool.query('DROP TABLE users');
  await pool.end();
});

beforeEach(async () => {
  // Clear the users table before each test
  await pool.query('DELETE FROM users');
});

describe('User API', () => {
  describe('POST /api/users', () => {
    it('should create a new user', async () => {
      const res = await request(app)
        .post('/api/users')
        .send({
          name: 'John Doe',
          email: 'john@example.com'
        });
      
      expect(res.statusCode).toBe(201);
      expect(res.body).toHaveProperty('id');
      expect(res.body.name).toBe('John Doe');
      expect(res.body.email).toBe('john@example.com');
    });
  });

  describe('GET /api/users', () => {
    it('should return all users', async () => {
      // Create a test user first
      await pool.query(
        'INSERT INTO users (name, email) VALUES ($1, $2)',
        ['Test User', 'test@example.com']
      );

      const res = await request(app).get('/api/users');
      
      expect(res.statusCode).toBe(200);
      expect(Array.isArray(res.body)).toBeTruthy();
      expect(res.body.length).toBe(1);
      expect(res.body[0].name).toBe('Test User');
    });
  });

  describe('GET /api/users/:id', () => {
    it('should return a user by id', async () => {
      const user = await pool.query(
        'INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *',
        ['Test User', 'test@example.com']
      );

      const res = await request(app).get(`/api/users/${user.rows[0].id}`);
      
      expect(res.statusCode).toBe(200);
      expect(res.body.name).toBe('Test User');
    });
  });
}); 