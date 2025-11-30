import { Outlet, NavLink, Navigate, useNavigate } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getUser } from "../api/DevTreeAPI";

export const AppLayout = () => {
    const navigate = useNavigate();

    //cerrar sesion
    const handleLogOut = () => {
        localStorage.removeItem("ACCESS_TOKEN"); // eliminamos ACCESS_TOKEN para que useQuery falle y forzamos una llamada que en el instante nos arroje el error en IsError y asi ejecute su condicional
        navigate("/auth/login");
    };

    const tabs = [
        { path: "/admin", content: "Links", icon: "fa-solid fa-bookmark" },
        {
            path: "/admin/profile",
            content: "Mi Perfil",
            icon: "fa-solid fa-user",
        },
    ];

    // useQuery
    const {
        data: userData,
        isLoading,
        isError,
    } = useQuery({
        queryKey: ["user"],
        queryFn: () => getUser(),
    });

    console.log(userData);

    if (isLoading) {
        return (
            <div className="w-full h-full min-h-screen bg-[#f7f6f6] flex justify-center items-center text-6xl">
                <h3>cargando...</h3>
            </div>
        );
    }

    //si existe un error al obtener el usuario o cuando se elimina el token del localStorage al cerrar sesion
    if (isError) {
        return <Navigate to="/auth/login" />;
    }

    if (userData)
        return (
            <div className="w-full h-full min-h-screen bg-[#f7f6f6]">
                <nav className="h-24 bg-slate-900 flex justify-around items-center">
                    <div className="sm:h-12   h-9">
                        <img
                            src="/logo.svg"
                            alt="logo-devTree"
                            className="h-full"
                        />
                    </div>
                    <button
                        className="px-2 py-1 bg-sky-500 hover:bg-sky-600 active:shadow-inner active:shadow-sky-700 text-white rounded-md cursor-pointer font-semibold hidden xs:block"
                        onClick={handleLogOut}
                    >
                        Cerrar sesion
                    </button>
                    <i className="fa-solid fa-arrow-right-from-bracket  text-white  block xs:hidden"></i>
                </nav>
                <main className="max-w-[60rem] mt-0 mx-auto px-[2rem] sm:px-[4rem]">
                    <header className="w-full h-16 border-gray-300 border-b  px-1">
                        <ul className="flex gap-x-6 h-full items-end ">
                            {tabs.map((tab, i) => (
                                <NavLink
                                    key={i}
                                    to={tab.path}
                                    end
                                    className={({ isActive }) =>
                                        isActive
                                            ? "text-sky-500  border-b-2 border-sky-500 pb-[17px]"
                                            : "text-gray-500 pb-[19px]"
                                    }
                                >
                                    <li className="w-full leading-3 flex align-top  gap-x-1">
                                        <i
                                            className={`${tab.icon} text-[11px]`}
                                        />
                                        <span>{tab.content}</span>
                                    </li>
                                </NavLink>
                            ))}
                        </ul>
                    </header>
                    <section className="flex justify-end pt-3 pb-6">
                        <span className="font-bold text-slate-900">
                            Visita Mi Perfil: /{userData.handle}
                        </span>
                    </section>

                    <Outlet />
                </main>
                <footer className="mt-12 text-center p-10 text-gray-400">
                    &copy; Desarrollado por Moises isaias Ortiz Gracia
                </footer>
            </div>
        );
};
