// Run with: npm test
// Telegram and GitHub are replaced by a tiny local server, so no real
// credentials or internet connection are needed.
import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config/env.js';
import { createGithubService, parseCalendar } from '../src/services/githubService.js';

let fake;
let fakeUrl;
let telegramCalls = [];
let telegramFails = false;
let githubFails = false;

before(async () => {
  fake = createServer((req, res) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      const send = (status, json) => {
        res.writeHead(status, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(json));
      };
      if (req.url.includes('/sendMessage')) {
        telegramCalls.push(JSON.parse(body));
        return telegramFails ? send(400, { ok: false, description: 'chat not found' }) : send(200, { ok: true });
      }
      if (githubFails) return send(429, {});
      if (req.url === '/graphql') {
        return send(200, { data: { user: { contributionsCollection: {
          contributionYears: [2025, 2026],
          contributionCalendar: { totalContributions: 3, weeks: [{ contributionDays: [
            { date: '2025-01-01', contributionCount: 3, contributionLevel: 'SECOND_QUARTILE' },
          ] }] },
        } } } });
      }
      const year = new URL(req.url, 'http://x').searchParams.get('y');
      return send(200, {
        total: year ? { [year === 'last' ? 'lastYear' : year]: 2 } : { 2024: 1, 2025: 2 },
        contributions: [
          { date: '2025-01-02', count: 2, level: 1 },
          { date: '2999-01-01', count: 0, level: 0 },
        ],
      });
    });
  });
  await new Promise((resolve) => fake.listen(0, '127.0.0.1', resolve));
  fakeUrl = `http://127.0.0.1:${fake.address().port}`;
});

after(() => fake.close());

const makeApp = (extra = {}) =>
  createApp(loadConfig({
    TELEGRAM_BOT_TOKEN: 'test-token',
    TELEGRAM_CHAT_ID: '42',
    TELEGRAM_API_BASE: fakeUrl,
    GITHUB_PUBLIC_API_BASE: fakeUrl,
    GITHUB_WEB_BASE: fakeUrl,
    CLIENT_ORIGIN: 'http://localhost:5173',
    ...extra,
  }));

const valid = (overrides = {}) => ({
  name: 'Test Visitor',
  email: 'visitor@example.com',
  subject: 'Hello there',
  message: 'This is a test message.',
  ...overrides,
});

describe('GET /api/health', () => {
  it('reports status without leaking secrets', async () => {
    const res = await request(makeApp()).get('/api/health').expect(200);
    assert.equal(res.body.telegram, 'configured');
    assert.ok(!JSON.stringify(res.body).includes('test-token'));
    assert.ok(res.headers['content-security-policy']);
  });
});

describe('POST /api/contact', () => {
  it('delivers a valid message to Telegram as plain text', async () => {
    telegramCalls = [];
    await request(makeApp()).post('/api/contact').send(valid({ message: '<b>bold</b> message' })).expect(201);
    assert.equal(telegramCalls.length, 1);
    assert.equal(telegramCalls[0].chat_id, '42');
    assert.equal(telegramCalls[0].parse_mode, undefined);
    assert.match(telegramCalls[0].text, /<b>bold<\/b> message/);
  });

  it('rejects missing fields and bad email addresses', async () => {
    const res = await request(makeApp()).post('/api/contact').send({ email: 'nope' }).expect(400);
    assert.deepEqual(Object.keys(res.body.errors).sort(), ['email', 'message', 'name', 'subject']);
  });

  it('rejects non-text values and over-long input', async () => {
    const res = await request(makeApp()).post('/api/contact')
      .send(valid({ name: { $gt: '' }, message: 'x'.repeat(2001) })).expect(400);
    assert.ok(res.body.errors.name && res.body.errors.message);
  });

  it('silently drops honeypot submissions', async () => {
    telegramCalls = [];
    await request(makeApp()).post('/api/contact').send(valid({ website: 'spam.example' })).expect(200);
    assert.equal(telegramCalls.length, 0);
  });

  it('does not send the same message twice', async () => {
    telegramCalls = [];
    const app = makeApp();
    await request(app).post('/api/contact').send(valid()).expect(201);
    await request(app).post('/api/contact').send(valid()).expect(200);
    assert.equal(telegramCalls.length, 1);
  });

  it('returns 502 when Telegram refuses, and allows a retry', async () => {
    const app = makeApp();
    telegramFails = true;
    const res = await request(app).post('/api/contact').send(valid()).expect(502);
    assert.equal(res.body.ok, false);
    telegramFails = false;
    await request(app).post('/api/contact').send(valid()).expect(201);
  });

  it('returns 503 when Telegram is not configured', async () => {
    await request(makeApp({ TELEGRAM_BOT_TOKEN: '' })).post('/api/contact').send(valid()).expect(503);
  });

  it('rate limits after five requests', async () => {
    const app = makeApp();
    for (let i = 0; i < 5; i += 1) await request(app).post('/api/contact').send({});
    await request(app).post('/api/contact').send({}).expect(429);
  });

  it('rejects broken JSON and oversized bodies', async () => {
    const app = makeApp();
    await request(app).post('/api/contact').set('Content-Type', 'application/json').send('{bad').expect(400);
    await request(app).post('/api/contact').send(valid({ message: 'x'.repeat(20_000) })).expect(413);
  });

  it('only allows the configured website origin (CORS)', async () => {
    const app = makeApp();
    const ok = await request(app).get('/api/health').set('Origin', 'http://localhost:5173');
    const bad = await request(app).get('/api/health').set('Origin', 'https://evil.example');
    assert.equal(ok.headers['access-control-allow-origin'], 'http://localhost:5173');
    assert.equal(bad.headers['access-control-allow-origin'], undefined);
  });
});

describe('GET /api/github/contributions', () => {
  it('returns data from the public API and hides future days', async () => {
    const res = await request(makeApp()).get('/api/github/contributions').expect(200);
    assert.equal(res.body.data.total, 2);
    assert.deepEqual(res.body.data.years, [2025, 2024]);
    assert.equal(res.body.data.days.length, 1);
  });

  it('uses GraphQL when a token is set', async () => {
    const res = await request(makeApp({ GITHUB_TOKEN: 'ghp_test', GITHUB_GRAPHQL_URL: `${fakeUrl}/graphql` }))
      .get('/api/github/contributions?year=2025').expect(200);
    assert.equal(res.body.data.source, 'GitHub GraphQL API');
    assert.equal(res.body.data.days[0].level, 2);
    assert.ok(!JSON.stringify(res.body).includes('ghp_test'));
  });

  it('rejects an invalid year', async () => {
    await request(makeApp()).get('/api/github/contributions?year=abc').expect(400);
  });

  it('returns 503 with no made-up data when the source fails', async () => {
    githubFails = true;
    const res = await request(makeApp()).get('/api/github/contributions').expect(503);
    assert.equal(res.body.data, undefined);
    githubFails = false;
  });

  it('serves the cached copy, marked stale, when a refresh fails', async () => {
    let time = Date.now();
    const service = createGithubService({ username: 'u', publicApiBase: fakeUrl }, { now: () => time });
    assert.equal((await service('last')).stale, false);
    githubFails = true;
    time += 2 * 60 * 60 * 1000;
    assert.equal((await service('last')).stale, true);
    githubFails = false;
  });
});

describe('GitHub profile page fallback', () => {
  const cell = '<td data-date="2026-01-01" id="d1" data-level="2" role="gridcell"></td>';
  const total = '<h2 id="js-contribution-activity-description">\n 1,204\n contributions</h2>';

  it('reads totals and daily counts', () => {
    const parsed = parseCalendar(`${total}${cell}<tool-tip for="d1">3 contributions on January 1st.</tool-tip>`);
    assert.deepEqual(parsed, { total: 1204, days: [{ date: '2026-01-01', count: 3, level: 2 }] });
  });

  it('rejects a page it cannot read', () => {
    assert.throws(() => parseCalendar(`${total}${cell}`));
  });
});

describe('unknown API routes', () => {
  it('returns a JSON 404', async () => {
    const res = await request(makeApp()).get('/api/nope').expect(404);
    assert.equal(res.body.ok, false);
  });
});
