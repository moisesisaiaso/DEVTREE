import mongoose, { Schema } from "mongoose";

interface Image {
    url: string;
    filename: String;
    public_id: string;
    owner: mongoose.Types.ObjectId; // referencia a User
}

const imageSchema = new Schema({
    url: {
        type: String,
        default: "",
        trim: true,
    },
    filename: {
        type: String,
        default: "",
        trim: true,
    },
    public_id: {
        type: String,
        default: "",
        trim: true,
    },
    owner: {
        // relación 1 : 1
        type: Schema.Types.ObjectId,
        ref: "User",
    },
});

const Image = mongoose.model<Image>("Image", imageSchema);

export default Image;

//Image.syncIndexes(); //para generar los inidces nuevos en la base de datos, utilizar solo si no hay migraciones y en desarrollo
