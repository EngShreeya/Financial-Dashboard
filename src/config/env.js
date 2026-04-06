function validateEnv() {
  const errors = [];

  const nodeEnv = process.env.NODE_ENV || "development";
  const allowedNodeEnvs = new Set(["development", "test", "production"]);
  if (!allowedNodeEnvs.has(nodeEnv)) {
    errors.push("NODE_ENV must be one of development, test, production");
  }

  const portRaw = process.env.PORT || "3000";
  const port = Number(portRaw);
  if (!Number.isInteger(port) || port <= 0 || port > 65535) {
    errors.push("PORT must be a valid TCP port number (1-65535)");
  }

  const mongodbUri = process.env.MONGODB_URI;
  if (!mongodbUri) {
    errors.push("MONGODB_URI is required");
  } else if (!/^mongodb(\+srv)?:\/\//.test(mongodbUri)) {
    errors.push("MONGODB_URI must start with mongodb:// or mongodb+srv://");
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    errors.push("JWT_SECRET is required");
  } else if (jwtSecret.length < 16) {
    errors.push("JWT_SECRET must be at least 16 characters");
  }

  if (errors.length > 0) {
    const error = new Error(`Environment validation failed:\n- ${errors.join("\n- ")}`);
    error.statusCode = 500;
    throw error;
  }

  return {
    nodeEnv,
    port,
    mongodbUri,
  };
}

module.exports = { validateEnv };
