import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

class GenerateJWT {
    static accessToken(payload: JwtPayload): string {
        const tokenSecret = process.env.ACCESS_TOKEN_SECRET;
        if (!tokenSecret) {
            throw new Error("ACCESS_TOKEN_SECRET no está definida");
        }
        return jwt.sign({ userId: payload }, tokenSecret, { expiresIn: "15d" });
    }

    static refreshToken(payload: JwtPayload): string {
        const tokenSecret = process.env.REFRESH_TOKEN_SECRET;
        if (!tokenSecret) {
            throw new Error("REFRESH_TOKEN_SECRET no está definida");
        }
        return jwt.sign({ userId: payload }, tokenSecret, { expiresIn: "10d" });
    }
}

export default GenerateJWT;
