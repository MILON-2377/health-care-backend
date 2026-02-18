import { FastifyInstance } from "fastify";

import AuthController from "./auth.controller";


export default async function authRoutes(route: FastifyInstance) {
    route.post("/register", AuthController.signUp);
}