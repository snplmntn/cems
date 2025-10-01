import dotenv from "dotenv";
dotenv.config();

import http from "http";
import app from "./app";

// Optional: initialize Socket.IO if a service exists
let server: http.Server;

process.on("uncaughtException", (err: any) => {
  // Minimal logging to avoid crashing loops
  console.error("Uncaught Exception - shutting down", err);
  process.exit(1);
});

const PORT = Number(process.env.PORT) || 5000;

async function bootstrap() {
  server = app.listen(PORT, () => {
    console.log(`CEMS API running at http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
  });
}

bootstrap().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});

process.on("unhandledRejection", (err: any) => {
  console.error("Unhandled Rejection - shutting down", err);
  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }
});
