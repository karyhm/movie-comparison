import type { ErrorCode } from "./types.ts";

export class AppError extends Error {
  public readonly status: number;
  public readonly code: ErrorCode;
  public readonly details?: unknown;

  constructor(status: number, code: ErrorCode, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(message = "Bad Request", details?: unknown) {
    super(400, "VALIDATION_ERROR", message, details);
  }
}

export class NotFoundError extends AppError {
  constructor(message = "Not Found", details?: unknown) {
    super(404, "NOT_FOUND", message, details);
  }
}

export class ConflictError extends AppError {
  constructor(message = "Conflict", details?: unknown) {
    super(409, "CONFLICT", message, details);
  }
}

export class UpstreamError extends AppError {
  constructor(message = "Upstream Service Error", details?: unknown) {
    super(502, "UPSTREAM_ERROR", message, details);
  }
}

export class InternalError extends AppError {
  constructor(message = "Internal Server Error", details?: unknown) {
    super(500, "INTERNAL_ERROR", message, details);
  }
}
