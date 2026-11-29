import { errorResponse } from "../utils/responses.js";
import { logger } from "../config/logger.js";

export function notFoundHandler(req, res) {
  res.status(404).json(errorResponse("Route not found", "NOT_FOUND"));
}

export function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || (err.name === "MulterError" ? 400 : 500);
  const code = err.code || (err.name === "MulterError" ? "UPLOAD_ERROR" : "INTERNAL_SERVER_ERROR");
  const message = statusCode >= 500 ? "Unexpected error" : (err.message || "Request failed");

  logger.error("Request failed", {
    method: req.method,
    url: req.originalUrl,
    statusCode,
    code,
    message
  });

  if (next) {
    // no-op to satisfy middleware signature for linters
  }

  res.status(statusCode).json(errorResponse(message, code));
}
