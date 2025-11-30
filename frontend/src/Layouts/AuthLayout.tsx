import { Outlet } from "react-router-dom";

export const AuthLayout = () => {
    return (
        <>
            <div className="bg-slate-800 h-full min-h-screen w-full p-6 text-white">
                <div className="max-w-80 h-auto  mx-auto">
                    <img src="/logo.svg" alt="logo-devTree" className="" />
                </div>
                <Outlet />
            </div>
        </>
    );
};
