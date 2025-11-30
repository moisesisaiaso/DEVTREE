import { v2 as cloudinary } from "cloudinary";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
) {
    throw new Error("No existen varibles de entorno para Cloudinary ");
}

// Configuration
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

//Subida de archivos a cloudinary
export const uploadToCloudinary = async (
    filePath: string,
    public_id: string
) => {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            public_id, //public_id es solo el nombre identificador  con el que se va a guardar el archivo en claudinary
        });
        return result; // {url, publit_id}
    } catch (error) {
        console.log(error);
        return { error: "subida a Cloudinary fallida" };
    } finally {
        try {
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        } catch (err: any) {
            console.error("Error al eliminar archivo temporal:", err.message);
        }
    }
};

//ACTUALIZAR RECURSO
export const updateToCloudinary = async (
    filePath: string,
    public_id: string
) => {
    try {
        const result = await cloudinary.uploader.upload(filePath, {
            public_id,
            overwrite: true,
        });

        return result;
    } catch (error) {
        return { error: "No se pudo actualizar el recurso en Cloudinary" };
    } finally {
        //elimina el archivo temporal, aunque el archivo temporal se encuentra en una carpeta que el mismo sistema operativo puede eliminar, no sabemos cuando lo haga y es mejor asegurarnos
        try {
            if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        } catch (err: any) {
            console.error("Error al eliminar archivo temporal:", err.message);
        }
    }
};

//eliminando archivo en cloudinary
export const deleteToCloudinary = async (publicId: string) => {
    try {
        const result = await cloudinary.uploader.destroy(publicId);
        return result; // { "result": "ok" }
    } catch (error) {
        console.log(error);
        return { error: "Eliminacion de recurso fallida" };
    }
};
