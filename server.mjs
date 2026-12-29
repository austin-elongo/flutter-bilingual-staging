import { createServer } from 'node:http';

const { routes, name } = await import('./fixtures.mjs');
const server = createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost');
  let status = 200;
  let body;
  if (request.method !== 'GET') {
    status = 405;
    response.setHeader('Allow', 'GET');
    body = { error: 'method_not_allowed' };
  } else if (url.pathname === '/health') {
    body = { ok: true, demo: name };
  } else if (Object.hasOwn(routes, url.pathname)) {
    [status, body] = routes[url.pathname](url.searchParams);
  } else {
    status = 404;
    body = { error: 'not_found' };
  }
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  response.end(JSON.stringify(body));
});
server.listen(Number(process.env.PORT || 3000), '127.0.0.1');
