import { Route, Routes, Navigate } from "react-router-dom";
import { Register } from "./pages/auth/Register.tsx";
import { AuthLayout } from "./Layouts/AuthLayout.tsx";
import { Login } from "./pages/auth/Login.tsx";
import { AppLayout } from "./Layouts/AppLayout.tsx";
import { LinkTreeView } from "./pages/LinkTreeView/LinkTreeView.tsx";
import { ProfileView } from "./pages/Profile/ProfileView.tsx";

function Router() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Navigate to="/admin" replace />} />
                <Route element={<AuthLayout />}>
                    <Route path="/auth/register" element={<Register />} />
                    <Route path="/auth/login" element={<Login />} />
                </Route>
                <Route path="/admin" element={<AppLayout />}>
                    {/* Al pasarle el path a un wraper para layout estamos generando una ruta padre que se comparte con todas las rutas internas - es decir genramos una rutas anidadas*/}
                    <Route index={true} element={<LinkTreeView />} />
                    {/** index={true} es la ruta indice hereda la ruta padre */}
                    <Route path="profile" element={<ProfileView />} />
                    {/*En rutas anidadas no se le debe antemoner al  el slash / que genera error por que ya lo asigna  */}
                </Route>
            </Routes>
        </>
    );
}

export default Router;
