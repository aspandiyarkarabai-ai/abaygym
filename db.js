require('dotenv').config();
const { Pool } = require('pg');

// pg reads PGHOST, PGPORT, PGDATABASE, PGUSER and PGPASSWORD automatically.
// Render provides a DATABASE_URL instead of the individual settings.
const pool = new Pool(process.env.DATABASE_URL
    ? { connectionString: process.env.DATABASE_URL }
    : {});
pool.on('error', error => console.error('Database connection:', error.message));
module.exports = pool;
