import { FastifyInstance } from "fastify";

export default async function routes(app: FastifyInstance){
    app.get("/", async () => {
        return {
            status: "ok",
            service:"PH Health Care API"
        }
    });
}