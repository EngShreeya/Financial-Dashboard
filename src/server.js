require("dotenv").config();

const app = require("./app");
const { connectDatabase } = require("./config/database");
const mongoose = require("mongoose");
const { validateEnv } = require("./config/env");

const { port } = validateEnv();
let server;

function shutdown(signal) {
  console.log(`${signal} received. Shutting down gracefully...`);
  const closeServer = server
    ? new Promise((resolve) => server.close(resolve))
    : Promise.resolve();

  closeServer
    .then(() => mongoose.connection.close())
    .then(() => {
      console.log("Shutdown complete");
      process.exit(0);
    })
    .catch((err) => {
      console.error("Error during shutdown:", err.message);
      process.exit(1);
    });
}

connectDatabase()
  .then(() => {
    server = app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
    });
    server.on("error", (err) => {
      if (err.code === "EADDRINUSE") {
        console.error(`Port ${port} is already in use. Set a different PORT and retry.`);
      } else {
        console.error("Server startup error:", err.message);
      }
      process.exit(1);
    });
  })
  .catch((err) => {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  });

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
