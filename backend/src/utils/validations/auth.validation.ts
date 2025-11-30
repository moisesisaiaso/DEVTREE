import { body } from "express-validator";

//esto solo valida pero no captura los errores, para capturar lo hacemos con validationResult
export const authValidation = [
    body("email")
        .notEmpty()
        .withMessage("El campo email es obligatorio")
        .isEmail()
        .withMessage("El formato del email no es válido"),
    body("password")
        .notEmpty()
        .withMessage("El campo password es obligatorio")
        .isLength({ min: 8, max: 15 })
        .withMessage(
            "El campo password debe tener minimo 8 caracteres y maximo 15"
        ),
    body("handle")
        .notEmpty()
        .withMessage("El campo handle es obligatorio")
        .isLength({ min: 8, max: 20 })
        .withMessage("Debe tener de 8 a 20 caracteres"),
];

export const profileValidation = [
    body("handle")
        .notEmpty()
        .withMessage("El campo handle no puede ir vacio")
        .isLength({ min: 8, max: 20 })
        .withMessage("debe tener de 8 a 20 caracteres"),
    body("description")
        .notEmpty()
        .withMessage("La descripcion no puede ir vacia"),
];
