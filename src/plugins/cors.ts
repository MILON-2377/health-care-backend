import cors from "@fastify/cors";
import { FastifyInstance } from "fastify";

export default async function corsPlugin(app:FastifyInstance) {
    app.register(cors, {
        origin: true,
        credentials: true
    })
}