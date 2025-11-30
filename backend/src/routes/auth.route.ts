import express from "express";
import { createAccount, signIn } from "../controllers/authController.ts";
import { authValidation } from "../utils/validations/auth.validation.ts"; // array de validadores con express-validator

const authenticationRouter = express.Router();

authenticationRouter.route("/register").post(authValidation, createAccount);

authenticationRouter.route("/login").post(authValidation.slice(0, -1), signIn);

//authValidation.slice(0, -1)  quita el ultimo elemento del array que es un validador que no hace falta para esta ruta

export default authenticationRouter;
