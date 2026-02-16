import buildApp from "./app";

const app = buildApp();

const start = async () => {
  try {
    await app.listen({ port: 5000, host: "0.0.0.0" });
    console.log("Server running on http:localhost:5000")
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};


start()