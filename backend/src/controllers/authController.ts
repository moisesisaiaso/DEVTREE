import slug from "slug";
import { Request, Response } from "express";
import { catchError } from "../utils/catchError.ts";
import User from "../models/User.ts";
import { HashedPassword, VerifyPassword } from "../utils/auth.ts"; // factory function
import GenerateJWT from "../utils/generateJWT.ts";
import Image from "../models/Image.ts";
import formidable from "formidable";

import fs from "fs";
import path from "path";

import { fileURLToPath } from "url";
import {
    deleteToCloudinary,
    updateToCloudinary,
    uploadToCloudinary,
} from "../utils/cloudinary.ts";

//CREAR CUENTA
export const createAccount = catchError(async (req: Request, res: Response) => {
    const { email, password, handle } = req.body;
    const user = await User.findOne({ email });
    if (user)
        return res.status(409).json({
            error: "El usuario ya se encuentra registrado",
        });

    const hashedPassword = await HashedPassword.hash(password);
    const handleSlug = slug(handle, "");

    const handleExist = await User.findOne({ handle: handleSlug });
    console.log(handleExist);
    if (handleExist)
        return res.status(409).json({
            error: "Nombre de usuario no disponible",
        });

    await User.create({
        ...req.body,
        password: hashedPassword,
        handle: handleSlug,
    });
    return res.status(201).json({ message: "Usuario creado con exito" });
});

// INICIAR SESION
export const signIn = catchError(async (req: Request, res: Response) => {
    const { email, password } = req.body;

    //revisar si el usuario esta registrado
    const user: any = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "Credenciales invalidas" });

    //comprobar el password
    const validatePassword = await VerifyPassword.compare(
        password,
        user.password
    );

    if (!validatePassword)
        return res.status(401).json({ error: "Credenciales invalidas" });

    const accessToken = GenerateJWT.accessToken(user._id); // se accede al id con _id por que en mongo los ides se generan asi _id

    return res.status(200).json({
        message: `Usuario validado con exito, Bienvenido ${user?.name}`,
        accessToken,
    });
});

//OBTENER DATOS DE USUARIO
// se ejecuta al ingresar a la pagina de admin para autenticar al usuario que se logueo con el token y la existencia de ese usuario en la BD
export const getUser = catchError(async (req: Request, res: Response) => {
    const id = req.user?.id;

    const user = await User.findById(id)
        .select("-password")
        .populate("profileImage"); // obtengo datos relacionados con otros documentos de otra coleccion, profileImage es la propiedad que se define en el modelo y es el identificador con el cual se relaciona con otra coleccion
    if (!user) return res.status(400).json({ error: "usuario no encontrado" });

    return res.status(200).json(user);
});

// ACTUALIZAR PERFIL DE USUARIO
export const updateProfile = catchError(async (req: Request, res: Response) => {
    const id = req.user.id;
    const { handle, description } = req.body;

    const user = await User.findById(id);
    if (!user) return res.status(400).json({ error: "usuario no encontrado" });

    const handleSlug = slug(handle, "");

    const handleExist = await User.findOne({
        handle: handleSlug,
        _id: { $ne: id }, // excluye la busqueda al usuario que estás editando
    });
    if (handleExist) {
        return res.status(409).json({
            error: "Nombre de usuario no disponible",
        });
    }

    // forma de actualizar desde la instancia aplicando el metodo .save accesible en la instancia
    user.handle = handleSlug;
    user.description = description; // sobreescribe el valor accediendo a la propiedad

    //Otra forma de sobreescribir todos los valores de user en conjunto
    //Object.assign(user, req.body);

    const result = await user.save();
    if (!result)
        return res.status(400).json({
            error: "No se pudo actualizar el recurso",
        });
    return res.status(200).json({ message: "Datos actualizados con exito" });
});

//CREAR IMAGEN
export const createProfileImage = catchError(
    async (req: Request, res: Response) => {
        const id = req.user.id;
        const form = formidable({ multiples: true });

        form.parse(req, async (err, fields, files) => {
            if (err)
                return res
                    .status(500)
                    .json({ error: "error al procesar archivo " });

            if (!files.image)
                return res
                    .status(400)
                    .json({ error: "La imagen es requerida" });
            const file = files.image[0];
            const uniqueName = Date.now() + "-" + file?.originalFilename;

            const uploadCloudinay: any = await uploadToCloudinary(
                file?.filepath!,
                uniqueName
            );

            if (uploadCloudinay.error)
                return res
                    .status(400)
                    .json({ error: "La imagen no se pudo guardar" });

            console.log(uploadCloudinay);

            const dataImage = {
                filename: uniqueName,
                url: uploadCloudinay.secure_url,
                public_id: uploadCloudinay.public_id,
                owner: id,
            };

            const result = await Image.create(dataImage);
            if (!result)
                return res.status(400).json({ error: "El recurso no se creo" });

            await User.updateOne({ _id: id }, { profileImage: result._id }); // actualizo User Para asignar a profileImage el id con el que se va a relacionar a la imagen creada

            return res.status(200).json({ message: "Imagen guardada", result });
        });
    }
);

// ACTUALIZAR IMAGEN
export const updateProfileImage = catchError(
    async (req: Request, res: Response) => {
        const form = formidable({ multiples: true });

        form.parse(req, async (err, fields, files) => {
            if (err)
                return res
                    .status(500)
                    .json({ error: "error al procesar archivo " });

            if (!files.image)
                return res
                    .status(400)
                    .json({ error: "La imagen es requerida" });

            const file = files.image[0];
            const uniqueName = Date.now() + "-" + file?.originalFilename;
            const public_id: any = req.params.oldFilename;
            const destroyCloudinary: any = await deleteToCloudinary(public_id);
            if (destroyCloudinary.error)
                return res
                    .status(500)
                    .json({ error: "Error al actualizar la imagen" });

            const uploadCloudinay: any = await uploadToCloudinary(
                file?.filepath!,
                uniqueName
            );

            if (uploadCloudinay.error)
                return res
                    .status(400)
                    .json({ error: "La imagen no se pudo actualizar" });

            const id = req.user.id;
            const dataImage = {
                filename: uniqueName,
                url: uploadCloudinay.secure_url,
                public_id: uploadCloudinay.public_id,
                owner: id,
            };

            const result = await Image.create(dataImage);
            if (!result)
                return res
                    .status(400)
                    .json({ error: "La imagen no pudo ser actualizado" });

            await User.updateOne({ _id: id }, { profileImage: result._id }); // actualizo User Para asignar a profileImage el id con el que se va a relacionar a la imagen creada

            return res
                .status(200)
                .json({ message: "Imagen Actualizada", result });
        });
    }
);

// update socialMedia_links
export const updateSocialMedia = catchError(
    async (req: Request, res: Response) => {
        const id = req.user.id;
        const user = await User.findById(id);
        if (!user)
            return res.status(400).json({ error: "Usuario no encontrado" });
        const socialMedia = req.body.social_Media;
        if (!socialMedia)
            return res
                .status(200)
                .json({ error: "No se puede enviar un valor vacio" });

        user.social_Media = socialMedia;

        const result = await user.save();

        if (!result)
            return res
                .status(400)
                .json({ error: "No se actualizaron las redes sociales " });
        return res.status(200).json({ message: "Redes sociales guardados" });
    }
);

// CREAR Y ACTUALIZAR IMAGEN EN DISCO CON MULTER

/*

//CREAR IMAGEN
export const createProfileImage = catchError(
    async (req: Request, res: Response) => {
        if (!req.file)
            return res.status(400).json({ error: "La imagen es requerida" });
        const { filename } = req.file; // file es el objeto que genera multer con propiedades como filename
        const id = req.user.id;


        const url =
            req.protocol + "://" + req.headers.host + "/upload/" + filename;

        const result = await Image.create({ filename, url, owner: id });
        if (!result)
            return res.status(400).json({ error: "El recurso no se creo" });

        await User.updateOne({ _id: id }, { profileImage: result._id }); // actualizo User Para asignar a profileImage el id con el que se va a relacionar a la imagen creada

        return res.status(200).json({ message: "recurso creado", result });
    }
);

// recreamos __filename y __dirname en ESM
const __filename = fileURLToPath(import.meta.url); // ruta completa del archivo actual
const __dirname = path.dirname(__filename); // carpeta donde está el archivo

// ACTUALIZAR IMAGEN
export const updateProfileImage = catchError(
    async (req: Request, res: Response) => {
        if (!req.file)
            return res.status(400).json({ error: "La imagen es requerida" });
        const { filename } = req.file;
        const oldFilename: any = req.params.oldFilename; // obtenemos el el nombre de la imagen que vamos a actualizar
        const id = req.user.id;

        const localFilePath = path.join(
            __dirname,
            "..", // retrocedo como si cd .. hacia src que es donde se encuentra /public/uploads
            "public",
            "uploads",
            oldFilename
        );

      
        fs.unlinkSync(localFilePath); //elimina imagen antigua de la carpeta local
        

        const url =
            req.protocol + "://" + req.headers.host + "/upload/" + filename; //url publica de la nueva imagen

        const result = await Image.findOneAndUpdate(
            { filename: oldFilename }, // filtro
            { filename, url, owner: id }, // actualización completa
            { new: true } // devuelve el documento actualizado
        );
        if (!result)
            return res
                .status(400)
                .json({ error: "El recurso no pudo ser actualizado" });

        return res
            .status(200)
            .json({ message: "La imagen se actualizo", result });
    }
);

*/
