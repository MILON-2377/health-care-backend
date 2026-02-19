import { FastifyReply } from "fastify";

interface ErrorResponse {
  success: boolean;
  message: string;
  errors?: unknown;
  code?: number;
}

export default function sendError(
  reply: FastifyReply,
  statusCode: number,
  payload: Omit<ErrorResponse, "success">,
) {
  return reply.status(statusCode).send({
    success: false,
    ...payload,
  });
}
