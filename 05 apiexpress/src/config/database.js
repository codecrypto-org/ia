const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.POSTGRES_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.POSTGRES_DB || 'northwind',
  password: process.env.POSTGRES_PASSWORD || 'postgres',
  port: process.env.DB_PORT || 5432,
});

module.exports = pool; 