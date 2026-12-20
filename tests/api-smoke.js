// Run against a LOCAL test database after npm start. Creates one fictional request.
require('dotenv').config();
const assert = require('node:assert/strict');
const { todayInAlmaty } = require('../validation');
const pool = require('../db');
const base = `http://localhost:${process.env.PORT || 3000}`;
const auth = 'Basic ' + Buffer.from('admin:' + process.env.ADMIN_PASSWORD).toString('base64');
const headers = { 'Content-Type': 'application/json', Authorization: auth };
let programId, requestId;
async function call(path, status, options = {}) {
    const response = await fetch(base + path, options);
    assert.equal(response.status, status, `${options.method || 'GET'} ${path}`);
    if (status !== 204) return response.json();
}
async function main() {
    const programs = await call('/api/programs', 200);
    assert.ok(Array.isArray(programs));
    await call('/api/requests', 401);
    await call('/api/programs', 400, { method: 'POST', headers, body: '{}' });
    await call('/api/requests', 400, { method: 'POST', headers, body: '{}' });
    const created = await call('/api/programs', 201, { method: 'POST', headers, body: JSON.stringify({name:'Smoke Test Mobility', category:'Group', description:'Mobility practice.', details:'Balance'}) });
    programId = created.id;
    assert.ok((await call('/api/programs', 200)).some(p => p.id === programId));
    const request = await call('/api/requests', 201, { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({name:'Demo Visitor',email:'test@example.com',preferred_date:todayInAlmaty(),message:'Smoke test request'}) });
    requestId = request.id;
    assert.ok((await call('/api/requests', 200, {headers})).some(r => r.id === requestId));
    await call('/api/programs/' + programId, 204, { method:'DELETE',headers });
    await call('/api/programs/' + programId, 404, { method:'DELETE',headers });
    programId = null;
    console.log('PASS: five API routes, validation, authorization, create/list/delete.');
}
main().catch(error => { console.error(error); process.exitCode = 1; }).finally(async () => {
    // Clean up only the exact rows created by this smoke test.
    try {
        if (programId) await pool.query('DELETE FROM programs WHERE id = $1', [programId]);
        if (requestId) await pool.query('DELETE FROM contact_requests WHERE id = $1', [requestId]);
    } finally { await pool.end(); }
});
