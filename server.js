require('dotenv').config();
const express = require('express');
const path = require('node:path');
const { timingSafeEqual } = require('node:crypto');
const pool = require('./db');
const { images, validateProgram, validateRequest } = require('./validation');
const app = express();
const port = process.env.PORT || 3000;
const adminPassword = process.env.ADMIN_PASSWORD;

// One shared demo administrator, not a separate account system.
// Never expose the requests list or card editing on a public host without protection.
if (!adminPassword || adminPassword.length < 12 || adminPassword.startsWith('replace_')) {
    console.error('Set ADMIN_PASSWORD in .env (at least 12 characters).');
    process.exit(1);
}

app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));

function adminOnly(req, res, next) {
    const header = req.get('Authorization') || '';
    const actual = Buffer.from(header);
    const expected = Buffer.from('Basic ' + Buffer.from('admin:' + adminPassword).toString('base64'));
    if (actual.length === expected.length && timingSafeEqual(actual, expected)) {
        res.set('Cache-Control', 'no-store');
        return next();
    }
    res.set('WWW-Authenticate', 'Basic realm="PULSE Fitness Admin"');
    return res.status(401).json({ error: 'Administrator authentication required.' });
}

// Express 4 forwards rejected promises to the error handler through this wrapper.
function asyncRoute(handler) {
    return (req, res, next) => Promise.resolve(handler(req, res)).catch(next);
}

// 1. Public cards
app.get('/api/programs', asyncRoute(async (req, res) => {
    const result = await pool.query('SELECT id, name, category, image, alt, description, details FROM programs ORDER BY id');
    res.json(result.rows);
}));

// 2. Add a card (admin)
app.post('/api/programs', adminOnly, asyncRoute(async (req, res) => {
    const error = validateProgram(req.body);
    if (error) return res.status(400).json({ error });
    const { name, category, description, details } = req.body;
    const result = await pool.query(
        `INSERT INTO programs (name, category, image, alt, description, details)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [name.trim(), category, images[category], category + ' fitness training', description.trim(), details.trim()]
    );
    res.status(201).json(result.rows[0]);
}));

// 3. Delete a card (admin)
app.delete('/api/programs/:id', adminOnly, asyncRoute(async (req, res) => {
    const id = Number(req.params.id);
    if (!/^\d+$/.test(req.params.id) || !Number.isInteger(id) || id < 1 || id > 2147483647) {
        return res.status(404).json({ error: 'Program not found.' });
    }
    const result = await pool.query('DELETE FROM programs WHERE id = $1 RETURNING id', [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: 'Program not found.' });
    res.status(204).end();
}));

// 4. Save a visitor request
app.post('/api/requests', asyncRoute(async (req, res) => {
    const error = validateRequest(req.body);
    if (error) return res.status(400).json({ error });
    const { name, email, preferred_date, message } = req.body;
    const result = await pool.query(
        `INSERT INTO contact_requests (name, email, preferred_date, message)
         VALUES ($1, $2, $3, $4) RETURNING id`,
        [name.trim(), email.trim(), preferred_date, message.trim()]
    );
    res.status(201).json({ id: result.rows[0].id, message: 'Your request has been saved.' });
}));

// 5. List visitor requests (admin)
app.get('/api/requests', adminOnly, asyncRoute(async (req, res) => {
    const result = await pool.query(
        `SELECT id, name, email, preferred_date::text AS preferred_date, message, created_at
         FROM contact_requests ORDER BY id DESC`
    );
    res.json(result.rows);
}));

// Keep the admin page out of the public navigation and protect direct access.
app.get(['/admin', '/admin.html'], adminOnly, (req, res) => {
    res.sendFile(path.join(__dirname, 'private', 'admin.html'));
});
app.use(express.static(path.join(__dirname, 'public')));
app.use('/api', (req, res) => res.status(404).json({ error: 'API route not found.' }));

app.use((error, req, res, next) => {
    if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' });
    if (error.type === 'entity.too.large') return res.status(400).json({ error: 'Request is too large.' });
    console.error('Server error:', error.message);
    res.status(500).json({ error: 'Server error. Please try again later.' });
});

app.listen(port, '0.0.0.0', () => console.log(`PULSE Fitness: http://localhost:${port}`));
