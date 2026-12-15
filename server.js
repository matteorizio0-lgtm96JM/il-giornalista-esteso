// Server locale solo per l'anteprima.
const http = require("http"), fs = require("fs"), path = require("path");
const root = path.join(__dirname, "sito");
const tipi = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".jpg": "image/jpeg", ".png": "image/png", ".pdf": "application/pdf", ".svg": "image/svg+xml" };
http.createServer((q, r) => {
  const f = path.join(root, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
  if (!f.startsWith(root + path.sep)) return r.writeHead(403).end();
  fs.readFile(f, (e, d) => e ? r.writeHead(404).end() : r.writeHead(200, { "Content-Type": tipi[path.extname(f)] || "application/octet-stream" }).end(d));
}).listen(4173, "127.0.0.1");
