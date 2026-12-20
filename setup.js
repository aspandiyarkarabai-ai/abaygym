const fs = require('node:fs');
const path = require('node:path');
const pool = require('./db');

// Initialize a fresh database once. Restarting never resets cards or requests.
async function init() {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');
        await client.query('SELECT pg_advisory_xact_lock(20261220)');
        const existing = await client.query("SELECT to_regclass('public.programs') AS programs");
        await client.query(fs.readFileSync(path.join(__dirname, 'database/schema.sql'), 'utf8'));
        if (!existing.rows[0].programs) {
            await client.query(fs.readFileSync(path.join(__dirname, 'database/seed.sql'), 'utf8'));
            console.log('Database initialized: 10 program cards.');
        } else {
            console.log('Database already initialized; existing data preserved.');
        }
        await client.query('COMMIT');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
}
init().catch(error => {
    console.error('Database initialization failed:', error.message);
    process.exitCode = 1;
}).finally(() => pool.end());
