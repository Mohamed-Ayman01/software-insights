const http = require("http");
const fs = require("fs");
const path = require("path");
const url = require("url");

const PORT = 3000;
const DATA_FILE = path.join(__dirname, "articles.json");

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Set CORS headers
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(200);
    res.end();
    return;
  }

  // Handle save requirements request
  if (pathname === "/save-requirements" && req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);
        const { articleType, requirements } = data;

        // Read current JSON file
        fs.readFile(DATA_FILE, "utf8", (err, fileContent) => {
          if (err) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Failed to read data file" }));
            return;
          }

          try {
            const articles = JSON.parse(fileContent);

            // Update the requirements
            if (articles.articles && articles.articles[articleType]) {
              articles.articles[articleType]["inputed-requirments"] =
                requirements;

              // Write back to file
              fs.writeFile(
                DATA_FILE,
                JSON.stringify(articles, null, 2),
                "utf8",
                (writeErr) => {
                  if (writeErr) {
                    res.writeHead(500, { "Content-Type": "application/json" });
                    res.end(JSON.stringify({ error: "Failed to save data" }));
                    return;
                  }

                  res.writeHead(200, { "Content-Type": "application/json" });
                  res.end(
                    JSON.stringify({
                      success: true,
                      message: "Requirements saved successfully",
                    }),
                  );
                },
              );
            } else {
              res.writeHead(400, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ error: "Article type not found" }));
            }
          } catch (parseErr) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Invalid JSON data" }));
          }
        });
      } catch (parseErr) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Invalid request body" }));
      }
    });
    return;
  }

  // Serve static files
  let filePath = path.join(
    __dirname,
    pathname === "/" ? "index.html" : pathname,
  );

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 - File Not Found</h1>", "utf-8");
      } else {
        res.writeHead(500);
        res.end("Server error", "utf-8");
      }
    } else {
      // Determine content type
      const ext = path.extname(filePath);
      let contentType = "text/html";

      if (ext === ".json") contentType = "application/json";
      else if (ext === ".css") contentType = "text/css";
      else if (ext === ".js") contentType = "application/javascript";
      else if (ext === ".html") contentType = "text/html";

      res.writeHead(200, { "Content-Type": contentType });
      res.end(content, "utf-8");
    }
  });
});

server.listen(PORT, "localhost", () => {
  console.log(`\n🚀 Programming Articles Server is running!`);
  console.log(`📖 Open your browser and navigate to: http://localhost:${PORT}`);
  console.log(
    `\n✅ Server is ready to serve articles and save requirements to the JSON file`,
  );
  console.log(`\nPress Ctrl+C to stop the server\n`);
});
