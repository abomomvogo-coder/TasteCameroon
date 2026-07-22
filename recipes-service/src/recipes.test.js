const { test, mock, before, after } = require('node:test');
const assert = require('node:assert');
const pool = require('./db');
const { startTestServer } = require('./testUtils');

let app, client;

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
  assert.strictEqual(res.body.service, 'recipes-service');
});

test('GET /recipes returns the list of recipes (mocked DB)', async (t) => {
  const fakeRows = [
    { id: 1, name: 'Okok', region_name: 'Centre', ingredients: ['Okok leaves'], cook_time_minutes: 90, category: 'Main dish' },
    { id: 2, name: 'Ndole', region_name: 'Littoral', ingredients: ['Ndole leaves'], cook_time_minutes: 120, category: 'Main dish' },
  ];
  t.mock.method(pool, 'query', async () => ({ rows: fakeRows }));

  const res = await client.get('/recipes');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.length, 2);
  assert.strictEqual(res.body[0].name, 'Okok');
});

test('GET /recipes/:id returns 404 for a missing recipe', async (t) => {
  t.mock.method(pool, 'query', async () => ({ rows: [] }));

  const res = await client.get('/recipes/9999');
  assert.strictEqual(res.status, 404);
  assert.strictEqual(res.body.error, 'Recipe not found');
});

test('GET /recipes/:id returns the recipe when found', async (t) => {
  const fakeRecipe = { id: 1, name: 'Achu', region_name: 'Northwest' };
  t.mock.method(pool, 'query', async () => ({ rows: [fakeRecipe] }));

  const res = await client.get('/recipes/1');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.name, 'Achu');
});

test('GET /recipes/region/:regionName filters by region', async (t) => {
  const fakeRows = [{ id: 3, name: 'Eru', region_name: 'Southwest' }];
  t.mock.method(pool, 'query', async () => ({ rows: fakeRows }));

  const res = await client.get('/recipes/region/Southwest');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body[0].region_name, 'Southwest');
});

test('POST /recipes rejects a request missing required fields', async () => {
  const res = await client.post('/recipes', { body: { name: 'Incomplete dish' } });
  assert.strictEqual(res.status, 400);
  assert.ok(res.body.error);
});

test('POST /recipes creates a recipe when payload is valid', async (t) => {
  const created = { id: 10, name: 'Koko', region_id: 9, ingredients: ['Leafy greens'], preparation: 'Cook it', cook_time_minutes: 90 };
  t.mock.method(pool, 'query', async () => ({ rows: [created] }));

  const res = await client.post('/recipes', {
    body: {
      name: 'Koko',
      region_id: 9,
      ingredients: ['Leafy greens'],
      preparation: 'Cook it',
      cook_time_minutes: 90,
    },
  });
  assert.strictEqual(res.status, 201);
  assert.strictEqual(res.body.name, 'Koko');
});

test('GET /regions returns the list of regions (mocked DB)', async (t) => {
  const fakeRegions = [
    { id: 1, name: 'Centre' },
    { id: 2, name: 'Littoral' },
  ];
  t.mock.method(pool, 'query', async () => ({ rows: fakeRegions }));

  const res = await client.get('/regions');
  assert.strictEqual(res.status, 200);
  assert.strictEqual(res.body.length, 2);
});