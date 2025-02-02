const request = require('supertest');
const app = require('../app');
const pool = require('../config/database');

describe('User API Tests', () => {
  beforeAll(async () => {
    // Crear la tabla users si no existe
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
  });

  beforeEach(async () => {
    // Limpiar la tabla antes de cada test
    await pool.query('DELETE FROM users');
    // Reiniciar la secuencia del id
    await pool.query('ALTER SEQUENCE users_id_seq RESTART WITH 1');
  });

  afterAll(async () => {
    // Limpiar y cerrar la conexión
    await pool.query('DROP TABLE IF EXISTS users');
    await pool.end();
  });

  describe('POST /api/users', () => {
    it('should create a new user', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@test.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/users')
        .send(userData);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(userData.name);
      expect(response.body.email).toBe(userData.email);
    });

    it('should not create a user with duplicate email', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@test.com',
        password: 'password123'
      };

      // Crear el primer usuario
      await request(app)
        .post('/api/users')
        .send(userData);

      // Intentar crear un usuario con el mismo email
      const response = await request(app)
        .post('/api/users')
        .send(userData);

      expect(response.status).toBe(500);
    });
  });

  describe('GET /api/users', () => {
    it('should get all users', async () => {
      const response = await request(app).get('/api/users');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('GET /api/users/:id', () => {
    it('should get a user by id', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@test.com',
        password: 'password123'
      };
      const user = await request(app)
        .post('/api/users')
        .send(userData);

      const response = await request(app).get(`/api/users/${user.body.id}`);
      expect(response.status).toBe(200);
      expect(response.body.name).toBe(userData.name);
    });

    it('should return 404 for non-existent user', async () => {
      const response = await request(app).get('/api/users/999');
      expect(response.status).toBe(404);
    });
  });

  describe('PUT /api/users/:id', () => {
    it('should update a user', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@test.com',
        password: 'password123'
      };
      const user = await request(app)
        .post('/api/users')
        .send(userData);

      const updatedData = {
        name: 'Updated User',
        email: 'updated@test.com',
        password: 'newpassword123'
      };

      const response = await request(app)
        .put(`/api/users/${user.body.id}`)
        .send(updatedData);

      expect(response.status).toBe(200);
      expect(response.body.name).toBe(updatedData.name);
      expect(response.body.email).toBe(updatedData.email);
    });

    it('should return 404 for updating non-existent user', async () => {
      const updatedData = {
        name: 'Updated User',
        email: 'updated@test.com',
        password: 'newpassword123'
      };

      const response = await request(app)
        .put('/api/users/999')
        .send(updatedData);

      expect(response.status).toBe(404);
    });
  });

  describe('DELETE /api/users/:id', () => {
    it('should delete a user', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@test.com',
        password: 'password123'
      };
      const user = await request(app)
        .post('/api/users')
        .send(userData);

      const response = await request(app).delete(`/api/users/${user.body.id}`);
      expect(response.status).toBe(200);
      expect(response.body.message).toBe('Usuario eliminado exitosamente');
    });

    it('should return 404 for deleting non-existent user', async () => {
      const response = await request(app).delete('/api/users/999');
      expect(response.status).toBe(404);
    });
  });
}); 