import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

declare global {
    //declara de forma global que el objeto request va a tener una propiedad user con un tipado especifico
    namespace Express {
        interface Request {
            user: { id: string }; // este valor es opcional ya que no va a estar en todas las rutas
        }
    }
}

const TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET || "";

const verifyJWT = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;

    if (
        !authHeader ||
        typeof authHeader !== "string" ||
        !authHeader.startsWith("Bearer ")
    ) {
        return res
            .status(401)
            .json({ error: "Token no proporcionado o mal formado" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        return res.status(401).json({ error: "Token ausente" });
    }

    jwt.verify(token, TOKEN_SECRET, (err, decoded) => {
        if (err) {
            return res.status(403).json({ error: "Token inválido" });
        }

        const { userId } = decoded as any;
        req.user = { id: userId }; // ✅ tipado limpio si extendiste Express.Request
        next();
    });
};

export default verifyJWT;
