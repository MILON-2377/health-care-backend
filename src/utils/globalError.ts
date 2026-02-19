import { FastifyError, FastifyReply, FastifyRequest } from "fastify";
import AppError from "./AppError";
import sendError from "./sendError";

export default function globalError(
  error: FastifyError | Error,
  _req: FastifyRequest,
  reply: FastifyReply
) {
  // AppError (controlled)
  if (error instanceof AppError) {
    return sendError(reply, error.statusCode, {
      message: error.message,
    });
  }

  // Prisma errors
  if ((error as any)?.code?.startsWith("P")) {
    return sendError(reply, 400, {
      message: "Database error",
      code: (error as any).code,
    });
  }

  // Validation errors
  if ((error as FastifyError).validation) {
    return sendError(reply, 422, {
      message: "Validation failed",
      errors: (error as FastifyError).validation,
    });
  }

  // Unknown errors
  console.error(" UNHANDLED ERROR:", error);

  return sendError(reply, 500, {
    message: "Internal Server Error",
  });
}
