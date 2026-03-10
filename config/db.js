// config/db.js
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost', // Change if needed
  user: 'postgres',  // Your PostgreSQL username
  password: 'MICO',      // Your PostgreSQL password
  database: 'CLINIC_A_M_SYSTEM', // Your PostgreSQL database name
  port: 5432,         // Default PostgreSQL port
  max: 10,            // Maximum number of clients in the pool
  idleTimeoutMillis: 30000, // Close idle clients after 30 seconds
  connectionTimeoutMillis: 2000 // Return an error after 2 seconds if connection could not be established
});

module.exports = pool;