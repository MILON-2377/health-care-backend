import Fastify from "fastify";

import routes from "./routes";
import globalError from "./utils/globalError";

export default function buildApp() {
  const app = Fastify({ logger: true });

  app.register(routes);

  app.setErrorHandler(globalError);

  return app;
}
