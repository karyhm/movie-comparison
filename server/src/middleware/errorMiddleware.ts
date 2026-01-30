import type Koa from "koa";
import { ZodError } from "zod";
import { AppError, ValidationError, InternalError } from "../errors.ts";

export const errorMiddleware: Koa.Middleware  = async(ctx, next) => {
    try {
        await next();
    } catch (err) {
        if (err instanceof ZodError) {
            const details = err.issues.map((e) => ({
                code: e.code,
                message: e.message
            }));
            const validationError = new ValidationError("Bad Request", details);
            ctx.status = validationError.status;
            ctx.body = {
                error: {
                    code: validationError.code,
                    message: validationError.message,
                    details: validationError.details
                }
            };
            return;
        }

        if (err instanceof AppError) {
            ctx.status = err.status;
            ctx.body = {
                error: {
                    code: err.code,
                    message: err.message,
                    details: err.details
                }
            };
            return;
        }

        const internalError = new InternalError();
        ctx.status = internalError.status;
        ctx.body = {
            error: {
                code: internalError.code,
                message: internalError.message
            }
        };
        ctx.app.emit("error", err, ctx);
    }
}
