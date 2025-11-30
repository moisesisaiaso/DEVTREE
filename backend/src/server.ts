import express from "express";
import cors from "cors";
import { corsConfig } from "./utils/cors.ts";
import router from "./routes/index.ts";
import { errorHandler } from "./utils/errorHandler.ts";
import path from "path";

import { fileURLToPath } from "url";

// recreamos __filename y __dirname en ESM
const __filename = fileURLToPath(import.meta.url); // ruta completa del archivo actual
const __dirname = path.dirname(__filename); // carpeta donde está el archivo

const app = express();

//LEER DATOS
app.use(express.json());

//CORS
app.use(cors(corsConfig)); // acceso  especifico de origen cruzado

// Servir carpeta "uploads" como pública
app.use("/upload", express.static(path.join(__dirname, "public", "uploads")));

app.get("/", (req, res) => {
    res.send("welcomen to express");
});

app.use(router);

app.use(errorHandler);

export default app;
