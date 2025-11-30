import multer from "multer";
import path from "path";
import fs from "fs";

import { fileURLToPath } from "url";

// recreamos __filename y __dirname en ESM
const __filename = fileURLToPath(import.meta.url); // ruta completa del archivo actual
const __dirname = path.dirname(__filename); // carpeta donde está el archivo

const uploadPath = path.join(__dirname, "..", "public", "uploads"); //"..", retrocedo como si cd .. para estar en src
// Crear carpeta public/uploads si no existe
if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Guardar en carpeta "public/uploads"
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    },
});

// Crear instancia de Multer con la configuración
export const upload = multer({ storage });
