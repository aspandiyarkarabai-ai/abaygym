const test = require('node:test');
const assert = require('node:assert/strict');
const { validateProgram, validateRequest, validDate } = require('../validation');
const day = '2026-12-20';
const request = { name: 'Demo Visitor', email: 'demo@example.com', preferred_date: '2026-12-21', message: 'Trial class please.' };
const program = { name: 'Mobility Basics', category: 'Group', description: 'Improve mobility.', details: 'Balance' };
test('valid program accepted', () => assert.equal(validateProgram(program), null));
test('missing or whitespace name rejected', () => assert.ok(validateProgram({ ...program, name: ' ' })));
test('unknown or non-string category rejected', () => {
    assert.ok(validateProgram({ ...program, category: 'Unknown' }));
    assert.ok(validateProgram({ ...program, category: ['Group'] }));
    assert.ok(validateProgram({ ...program, category: 'constructor' }));
});
test('overlong description rejected', () => assert.ok(validateProgram({ ...program, description: 'x'.repeat(501) })));
test('valid contact request accepted', () => assert.equal(validateRequest(request, day), null));
test('bad email rejected', () => assert.ok(validateRequest({ ...request, email: 'invalid' }, day)));
test('past and impossible dates rejected', () => {
    assert.equal(validDate('2026-12-19', day), false);
    assert.equal(validDate('2027-02-30', day), false);
    assert.equal(validDate(day, day), true);
});
test('empty and overlong messages rejected', () => {
    assert.ok(validateRequest({ ...request, message: '' }, day));
    assert.ok(validateRequest({ ...request, message: 'x'.repeat(301) }, day));
});
test('missing body rejected', () => {
    assert.ok(validateRequest(null, day));
    assert.ok(validateProgram(null));
});
