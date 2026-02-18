import { FastifyReply, FastifyRequest } from 'fastify';

import asyncHandler from "@/utils/asyncHandler";


export default class AuthController {
    public static signUp = asyncHandler(async(req: FastifyRequest, res: FastifyReply) => {
        const body = req.body;

        console.log("body", body);

        return res.status(201).send({
            success: true,
            message:"User registation successfull"
        });
    })
}