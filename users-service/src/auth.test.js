const { test, before, after } = require('node:test');
const assert = require('node:assert');
const jwt = require('jsonwebtoken');
const pool = require('./db');
const { startTestServer } = require('./testUtils');

let app, client;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

before(() => {
  app = require('./index');
  client = startTestServer(app);
});

after(async () => {
  await client.close();
});

test('GET /health returns ok status', async () => {
  const res = await client.get('/health');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.status, 'ok');
  assert.strictEqual(res.body.service, 'users-service');
});

test('POST /auth/register rejects missing fields', async () => {
  const res = await client.post('/auth/register', { body: { email: 'a@b.com' } });
  assert.strictEqual(res.status, 400);
  assert.ok(res.body.error);
});

test('POST /auth/register creates a new user and returns a token', async (t) => {
  t.mock.method(pool, 'query', async (sql) => {
    if (sql.includes('SELECT id FROM users')) return { rows: [] }; // no existing user
    return { rows: [{ id: 1, email: 'merveille@example.com', name: 'Merveille' }] };
  });

  const res = await client.post('/auth/register', {
    body: { email: 'merveille@example.com', password: 'secret123', name: 'Merveille' },
  });
  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.user.email, 'merveille@example.com');
  assert.ok(res.body.token, 'a JWT token should be returned');
});

test('POST /auth/register rejects a duplicate email', async (t) => {
  t.mock.method(pool, 'query', async () => ({ rows: [{ id: 1 }] })); // user already exists

  const res = await client.post('/auth/register', {
    body: { email: 'existing@example.com', password: 'secret123' },
  });
  assert.strictEqual(res.status, 409);
});

test('POST /auth/login rejects invalid credentials', async (t) => {
  t.mock.method(pool, 'query', async () => ({ rows: [] })); // no matching user

  const res = await client.post('/auth/login', {
    body: { email: 'nobody@example.com', password: 'wrongpass' },
  });
  assert.strictEqual(res.status, 401);
});

test('GET /users/:userId/favorites requires authentication', async () => {
  const res = await client.get('/users/1/favorites');
  assert.strictEqual(res.status, 401);
  assert.strictEqual(res.body.error, 'No token provided');
});

test('GET /users/:userId/favorites returns favorites for the authenticated user', async (t) => {
  t.mock.method(pool, 'query', async () => ({ rows: [{ recipe_id: 3 }, { recipe_id: 7 }] }));

  const token = jwt.sign({ userId: 1, email: 'merveille@example.com' }, JWT_SECRET, { expiresIn: '1h' });
  const res = await client.get('/users/1/favorites', { headers: { Authorization: `Bearer ${token}` } });
  assert.strictEqual(res.status, 200);
  assert.deepStrictEqual(res.body, [3, 7]);
});

test('GET /users/:userId/favorites rejects access to another user\'s favorites', async () => {
  const token = jwt.sign({ userId: 1, email: 'merveille@example.com' }, JWT_SECRET, { expiresIn: '1h' });
  const res = await client.get('/users/2/favorites', { headers: { Authorization: `Bearer ${token}` } });
  assert.strictEqual(res.status, 403);
});