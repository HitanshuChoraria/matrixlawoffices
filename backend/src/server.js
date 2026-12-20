import "./env.js";
import app from "./app.js";

const rawPort = process.env.PORT;
const PORT = rawPort ? (/^\d+$/.test(rawPort) ? Number(rawPort) : rawPort) : 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running on ${typeof PORT === "number" ? `http://localhost:${PORT}` : PORT}`);
});

function shutdown(signal) {
  console.log(`Received ${signal}. Closing server gracefully...`);
  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });
  setTimeout(() => {
    console.error("Forcefully shutting down after timeout.");
    process.exit(1);
  }, 10000).unref();
}

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled Promise Rejection:", reason);
});

process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception:", err);
  shutdown("uncaughtException");
});
