const assert = require('node:assert/strict');
const neonPath = require.resolve('@neondatabase/serverless');
require.cache[neonPath] = { id: neonPath, filename: neonPath, loaded: true, exports: { neon: () => async () => [{ now: 'isolated-db-time' }] } };
const { handler } = require('./handler');
(async () => {
  for (const [url, status, expected] of [['/hello', 200, 'Hello from path!'], ['/', 200, 'Hello from root!'], ['/missing', 404, undefined]]) {
    const response = await handler({ version: '2.0', routeKey: '$default', rawPath: url, rawQueryString: '', headers: { host: 'localhost' }, requestContext: { http: { method: 'GET', path: url, sourceIp: '127.0.0.1', protocol: 'HTTP/1.1' } }, isBase64Encoded: false }, {});
    assert.equal(response.statusCode, status);
    const body = JSON.parse(response.body);
    if (expected) assert.equal(body.message, expected);
    if (url === '/') assert.equal(body.date, 'isolated-db-time');
  }
  console.log('PASS Lambda HTTP adapter routes with stub Neon query, no external database');
})().catch(error => { console.error(error); process.exitCode = 1; });
