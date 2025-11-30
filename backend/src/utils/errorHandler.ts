import { Request, Response, NextFunction } from "express";

interface Error {
    message: string;
    type: string;
    value: string;
}

export const errorHandler = (
    error: any,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    if (error.name === "ValidationError") {
        const { errors } = error;
        const errObj = Object.entries(errors).reduce(
            (acc, [field, err]: any) => {
                acc[field] = {
                    message: err.message,
                    type: err.kind,
                    value: err.value,
                };

                return acc;
            },
            {} as Record<string, Error>
        );
        return res.status(400).json(errObj);
    }

    if (error.code === 11000) {
        const field: any = Object.keys(error.keyValue)[0];
        const value = error.keyValue[field];
        return res.status(409).json({
            [field]: {
                message: `El valor ${value} ya existe en el campo ${field}`,
                value,
            },
        });
    }

    if (error.name === "castError") {
        return res.status(400).json({
            message: `Tipo de dato invalido ${error.value}`,
            path: error.path,
            expectedType: error.kind,
        });
    }

    //Errores de conexión o red
    if (error.name === "MongoNetworkError") {
        return res
            .status(503)
            .json({ message: "Error de conexión con la base de datos" });
    }
    return res.status(500).json({
        message: error.message,
        error: error,
    });
};
