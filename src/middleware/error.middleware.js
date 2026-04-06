function notFoundHandler(req, res) {
  return res.status(404).json({
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

function errorHandler(err, _req, res, _next) {
  if (res.headersSent) return;

  if (err && err.name === "CastError") {
    return res.status(400).json({ message: `Invalid ${err.path} format` });
  }

  if (err && err.name === "ValidationError") {
    return res.status(400).json({ message: err.message || "Validation failed" });
  }

  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON payload" });
  }

  if (err && err.statusCode && err.message) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  console.error(err);
  return res.status(500).json({ message: "Something went wrong on the server" });
}

module.exports = { notFoundHandler, errorHandler };
