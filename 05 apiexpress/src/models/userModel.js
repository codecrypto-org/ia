const pool = require('../config/database');

class UserModel {
  async getAllUsers() {
    const query = 'SELECT * FROM users';
    const { rows } = await pool.query(query);
    return rows;
  }

  async getUserById(id) {
    const query = 'SELECT * FROM users WHERE id = $1';
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }

  async createUser(userData) {
    const { name, email, password } = userData;
    const query = 'INSERT INTO users (name, email, password) VALUES ($1, $2, $3) RETURNING *';
    const { rows } = await pool.query(query, [name, email, password]);
    return rows[0];
  }

  async updateUser(id, userData) {
    const { name, email, password } = userData;
    const query = 'UPDATE users SET name = $1, email = $2, password = $3 WHERE id = $4 RETURNING *';
    const { rows } = await pool.query(query, [name, email, password, id]);
    return rows[0];
  }

  async deleteUser(id) {
    const query = 'DELETE FROM users WHERE id = $1 RETURNING *';
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }
}

module.exports = new UserModel(); 