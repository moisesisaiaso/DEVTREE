import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "@radix-ui/themes/styles.css";
import { Theme } from "@radix-ui/themes";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import "./index.css";
import Router from "./router.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Theme>
            {/*wraper para la libreria de componentes Radix*/}
            <BrowserRouter>
                {/*con esto ya podemos usar react query en toda la aplicacion*/}
                <QueryClientProvider client={queryClient}>
                    <Router />
                    {/*Esto nos genera un boton en todas nuestra aplicacion para poder acceder a las herramientas de consulta de  reat-query*/}
                    <ReactQueryDevtools />
                </QueryClientProvider>
                {/**Componente para notificaciones animadas con react-toastufy */}
                <ToastContainer /> {/*wraper para la libreria de Toast*/}
            </BrowserRouter>
        </Theme>
    </StrictMode>
);
