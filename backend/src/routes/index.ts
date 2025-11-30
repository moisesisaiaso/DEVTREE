import express from "express";
import authenticationRouter from "./auth.route.ts";
import userRouter from "./user.route.ts";

const router = express.Router();

router.use("/auth", authenticationRouter);

router.use("/user", userRouter);

export default router;
