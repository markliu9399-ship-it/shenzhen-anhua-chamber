import "dotenv/config";
import { spawnSync } from "node:child_process";

const result = spawnSync("npx", ["payload", "generate:importmap"], {
  stdio: "inherit",
  shell: true,
  env: process.env,
});

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}
