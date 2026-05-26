import "dotenv/config";
import net from "node:net";

const url = process.env.DATABASE_URL;
if (!url) {
  console.warn("[db] DATABASE_URL is not set. Copy .env.example to .env");
  process.exit(0);
}

let host = "127.0.0.1";
let port = 5432;

try {
  const parsed = new URL(url.replace(/^postgresql:/, "http:"));
  host = parsed.hostname || host;
  port = Number(parsed.port || port);
} catch {
  console.warn("[db] Could not parse DATABASE_URL.");
  process.exit(0);
}

const reachable = await new Promise<boolean>((resolve) => {
  const socket = net.connect({ host, port, timeout: 2000 }, () => {
    socket.end();
    resolve(true);
  });
  socket.on("error", () => resolve(false));
  socket.on("timeout", () => {
    socket.destroy();
    resolve(false);
  });
});

if (!reachable) {
  console.warn(
    `[db] PostgreSQL is not reachable at ${host}:${port}. Run "npm run db:up" (Docker) or start your local Postgres, then reload /admin.`,
  );
}
