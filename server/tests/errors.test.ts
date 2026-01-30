import {
  AppError,
  ValidationError,
  NotFoundError,
  ConflictError,
  UpstreamError,
  InternalError,
} from "../src/errors.ts";

describe("errors", () => {
  it("AppError sets status, code, message, and details", () => {
    const err = new AppError(418, "CONFLICT", "Message", { status: 418 });

    expect(err.status).toBe(418);
    expect(err.code).toBe("CONFLICT");
    expect(err.message).toBe("Message");
    expect(err.details).toEqual({ status: 418 });
  });

  it("error subclasses set correct defaults", () => {
    expect(new ValidationError().status).toBe(400);
    expect(new ValidationError().code).toBe("VALIDATION_ERROR");

    expect(new NotFoundError().status).toBe(404);
    expect(new NotFoundError().code).toBe("NOT_FOUND");

    expect(new ConflictError().status).toBe(409);
    expect(new ConflictError().code).toBe("CONFLICT");

    expect(new UpstreamError().status).toBe(502);
    expect(new UpstreamError().code).toBe("UPSTREAM_ERROR");

    expect(new InternalError().status).toBe(500);
    expect(new InternalError().code).toBe("INTERNAL_ERROR");
  });
});
