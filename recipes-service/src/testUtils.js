const http = require('node:http');

// Starts the given express app on an ephemeral port and returns helpers
// to make requests against it, plus a close() to shut it down.
function startTestServer(app) {
  const server = app.listen(0);
  const { port } = server.address();

  function request(method, path, { body, headers } = {}) {
    return new Promise((resolve, reject) => {
      const data = body ? JSON.stringify(body) : null;
      const req = http.request(
        {
          hostname: '127.0.0.1',
          port,
          path,
          method,
          headers: {
            'Content-Type': 'application/json',
            ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {}),
            ...headers,
          },
        },
        (res) => {
          let raw = '';
          res.on('data', (chunk) => (raw += chunk));
          res.on('end', () => {
            let parsed;
            try {
              parsed = raw ? JSON.parse(raw) : null;
            } catch {
              parsed = raw;
            }
            resolve({ status: res.statusCode, body: parsed });
          });
        }
      );
      req.on('error', reject);
      if (data) req.write(data);
      req.end();
    });
  }

  return {
    get: (path, opts) => request('GET', path, opts),
    post: (path, opts) => request('POST', path, opts),
    del: (path, opts) => request('DELETE', path, opts),
    close: () => new Promise((resolve) => server.close(resolve)),
  };
}

module.exports = { startTestServer };