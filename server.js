
const http = require("http");

const SECRET = process.env.BRIDGE_BEARER_KEY;

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health" && req.method === "GET") {
    res.end(JSON.stringify({
      status: "online",
      service: "Royal Message Bridge"
    }));
    return;
  }

  if (req.headers.authorization !== `Bearer ${SECRET}` || !SECRET) {
    res.writeHead(401);
    res.end(JSON.stringify({ error: "Unauthorized" }));
    return;
  }

  if (req.url === "/bridge/status") {
    res.end(JSON.stringify({
      status: "connected",
      bridge: "Royal Message"
    }));
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not found" }));
});

server.listen(process.env.PORT || 3000, "0.0.0.0");
