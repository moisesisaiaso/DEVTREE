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

export const socialMediaValidation = [
    body("social_Media")
        .notEmpty()
        .withMessage("el campo social_Media no puede ir vacio")
        .isArray({ min: 1, max: 8 })
        .withMessage(
            "social_Media debe ser un array con exactamente 8 elementos"
        ),
    body("social_Media.*.name")
        .exists()
        .withMessage("Cada objeto debe tener un campo name"),

    body("social_Media.*.url")
        .exists()
        .withMessage("Cada objeto debe tener un campo url")
        .isURL()
        .withMessage("El campo 'url' debe ser una URL válida"),

    body("social_Media.*.enabled")
        .exists()
        .withMessage("Cada objeto debe tener un campo enabled")
        .isBoolean()
        .withMessage("El campo 'enabled' es booleano"),
];
