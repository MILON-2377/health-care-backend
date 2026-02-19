import { FastifyInstance } from "fastify";

import authRoutes from "@/modules/auth/auth.routes";

export default async function routes(app: FastifyInstance) {
  app.register(authRoutes, { prefix: "/api/v1/auth" });

  app.get("/", async () => {
    return {
      status: "ok",
      service: "PH Health Care API",
    };
  });



}
