// Import module bawaan Node.js
const http = require("http");
const fs = require("fs");
const path = require("path");

// Tentukan port yang bisa kamu ubah-ubah
const PORT = 1234; // bisa diganti jadi 8081, 3000, dsb

// Buat server
const server = http.createServer((req, res) => {
  console.log(`Akses: ${req.url}`);

  // Tentukan file yang diminta
  let filePath = "." + req.url;
  if (filePath === "./") {
    filePath = "./index.html"; // default
  }

  // Tentukan ekstensi file
  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeTypes = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".png": "image/png",
    ".jpg": "image/jpg",
    ".jpeg": "image/jpeg",
    ".gif": "image/gif",
    ".svg": "image/svg+xml",
  };

  const contentType = mimeTypes[extname] || "application/octet-stream";

  // Baca file dan tampilkan
  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 - File tidak ditemukan");
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`);
      }
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content, "utf-8");
    }
  });
});

// Jalankan server
server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
