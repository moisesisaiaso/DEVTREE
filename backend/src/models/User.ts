import mongoose, { Schema } from "mongoose";

interface SocialMedia {
    name: string;
    url: string;
    enabled: boolean;
}

export interface IUser {
    handle: string;
    name: string;
    email: string;
    password: string;
    description: string;
    url: string;
    publit_id: string;
    social_Media: SocialMedia[];
    profileImage: mongoose.Types.ObjectId;
}

// definimos primero el esquema sus restricciones
const userSchema = new Schema({
    handle: {
        type: String,
        required: [true, "El campo handle es requerido"],
        trim: true,
        unique: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
        validate: {
            validator: (val: string) => isNaN(Number(val)),
            message: "Se espera que el valor sea una cadena de texto",
        },
    },
    email: {
        type: String,
        required: [true, "El campo Email es requerido"],
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        default: "",
        trim: true,
    },
    social_Media: {
        type: Array,
        default: [
            { name: "Facebook", url: "", enabled: false },
            { name: "Github", url: "", enabled: false },
            { name: "Instagrame", url: "", enabled: false },
            { name: "X", url: "", enabled: false },
            { name: "Youtube", url: "", enabled: false },
            { name: "Linkedin", url: "", enabled: false },
            { name: "Whatsaap", url: "", enabled: false },
            { name: "Tiktok", url: "", enabled: false },
        ],
        trim: true,
    },
    profileImage: { type: Schema.Types.ObjectId, ref: "Image" }, // relación 1:1
});

// definir el modelo asignando el nombre y el esquema al que pertenece
//const User = mongoose.model("User", userSchema);

//para tipar el esquema de nuestro modelo lo podemos hacer con una practica llamada GENERICS que es agregar <Interfaz o Type> entre la propiedad model y los ()
const User = mongoose.model<IUser>("User", userSchema);

//User.syncIndexes(); //para generar los inidces nuevos en la base de datos, utilizar solo si no hay migraciones y en desarrollo

export default User;
