import { CorsOptions } from "cors";
import dotenv from "dotenv";

dotenv.config();

const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

export const corsConfig: CorsOptions = {
    origin: (origin, callback) => {
        //esta logica nos va a permitir trabajar en desarrollo y produccion para hacer pruebas con postman, de esta forma no nos va a arrojar el error de cors ya que estaremos ejecutando para desarrollo npm run dev:api
        const whiteList: Array<string | undefined> = [FRONTEND_URL];
        if (process.argv[2] === "--api") {
            // con esto reconocemos si se esta ejecutando con el comando de desarrollo de ser asi le pasamos al array de origenes un undefined ya que postma en su origen arroja un undefined
            whiteList.push(undefined);
        }

        // de esta forma estamos diciendo que de acceso a los origenes del array que va a ser el origen de nuestra variable de entorno o al origen udefined que representa postman cuando se ejecuta con npm run dev:api
        if (whiteList.includes(origin)) {
            //aqui le pasamos el dominio(frontend) al que queremos dar acceso
            callback(null, true); //permite el acceso
        } else {
            callback(new Error("Error de CORS")); //deniega y manda el error
        }
    },
};
