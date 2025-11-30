import { Request, Response, NextFunction } from "express";
import { validationResult } from "express-validator";

type Controller = (req: Request, res: Response, next: NextFunction) => any;

export const catchError = (controller: Controller) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        //Capturo los errores de validacion en rutas con express-validator
        let errors = validationResult(req); // cuando hay errores genera un array de errores, de lo contrario esta vacio
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.mapped() });
        }

        await controller(req, res, next).catch(next);
    };
};
