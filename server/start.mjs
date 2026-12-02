import { existsSync, mkdirSync, copyFileSync } from "node:fs";

import { join } from "node:path";
import { spawn } from "node:child_process";

const dataDirectory = process.env.RAILWAY_VOLUME_MOUNT_PATH || "./data";

const databasePath = join(dataDirectory, "db.json");
const port = process.env.PORT || "3001";

mkdirSync(dataDirectory, { recursive: true });

if (!existsSync(databasePath)) {
  copyFileSync("./db.json", databasePath);
  console.log("Initialized database from sample data.");
} else {
  console.log("Using existing persistent database.");
}

const server = spawn(
  process.execPath,
  [
    "./node_modules/json-server/lib/bin.js",
    databasePath,
    "--host",
    "0.0.0.0",
    "--port",
    port,
  ],
  {
    stdio: "inherit",
  },
);

server.on("error", (error) => {
  console.error("Unable to start API:", error);
  process.exit(1);
});

server.on("exit", (code) => {
  process.exit(code ?? 1);
});

process.on("SIGTERM", () => {
  server.kill("SIGTERM");
});

process.on("SIGINT", () => {
  server.kill("SIGINT");
});
