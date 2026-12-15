import { env } from "./config/env.js";
import { createApp } from "./app.js";
import { pool } from "./db/pool.js";

const app = createApp();
const host = process.env.HOST || "0.0.0.0";

app.listen(env.port, host, () => {
  console.log(`${env.appName} Express API listening on http://${host}:${env.port}`);
  pool
    .query("SELECT 1")
    .then(() => {
      console.log("Database connectivity verified.");
    })
    .catch((err) => {
      console.error("Database startup check failed:", err instanceof Error ? err.message : err);
    });
});
