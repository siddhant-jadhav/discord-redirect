'use strict';

const http = require('http');

const DEFAULT_INVITE_URL = 'https://discord.gg/r6YdHMwG4';

function resolveTargetUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // Fall back to default URL if env var is invalid.
  }
  return DEFAULT_INVITE_URL;
}

const TARGET_URL = resolveTargetUrl(process.env.DISCORD_INVITE_URL || DEFAULT_INVITE_URL);
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const safeTargetUrl = escapeHtml(TARGET_URL);
const redirectHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta http-equiv="refresh" content="0; url=${safeTargetUrl}" />
    <title>Redirecting to Discord…</title>
  </head>
  <body>
    <p>Redirecting to <a href="${safeTargetUrl}">${safeTargetUrl}</a>…</p>
  </body>
</html>
`;

const server = http.createServer((req, res) => {
  const pathname = (req.url || '/').split('?')[0];

  if (pathname === '/health') {
    const body = JSON.stringify({ status: 'ok', redirectTo: TARGET_URL });
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(req.method === 'HEAD' ? undefined : body);
    return;
  }

  res.writeHead(302, {
    Location: TARGET_URL,
    'Cache-Control': 'no-store, max-age=0',
    'Content-Type': 'text/html; charset=utf-8',
  });
  res.end(req.method === 'HEAD' ? undefined : redirectHtml);
});

server.listen(PORT, HOST, () => {
  console.log(`Discord redirect server listening on http://${HOST}:${PORT} -> ${TARGET_URL}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
