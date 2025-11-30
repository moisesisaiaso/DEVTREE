import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import type { LoginForm } from "../../types";
import { useAuth } from "../../utils/useAuth";

import { useEffect } from "react";

export const Login = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("ACCESS_TOKEN");

    //Si el usuario esta logueado entonces no permitir acceso al login
    useEffect(() => {
        if (token) {
            navigate("/admin");
        }
    }, [token, navigate]);

    const inicialValue = {
        email: "",
        password: "",
    };
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({ defaultValues: inicialValue });

    const [response, , loginUser] = useAuth();

    const onSubmit = async (data: LoginForm) => {
        const res: any = await loginUser("/auth/login", data);
        console.log(res);
        if (res.includes("Error")) return;

        reset(inicialValue);

        navigate("/admin");
    };
    console.log(response.includes("Error"));

    return (
        <>
            <section className="flex flex-col w-full items-center gap-y-4">
                <h1 className="mt-4 font-bold text-2xl">Inicia Sesion</h1>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-y-4 h-auto bg-[#fcfbfb] text-slate-600 py-10 px-4 rounded-md font-semibold w-80"
                >
                    <div className="flex flex-col gap-y-1">
                        <label htmlFor="email">E-mail</label>
                        <input
                            type="email"
                            {...register("email", {
                                required: "Este campo es requerido",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Formato de email invalido",
                                },
                            })}
                            className="bg-[#f1f1f1e7] rounded-md py-2 px-3 border border-[#eeeeeee7]  text-[12.5px] focus:outline-none focus:boder focus:border-[#ccc9c9e7]"
                            placeholder="Email de Registro"
                        />
                        {/**Alerta*/}
                        {errors.email && (
                            <span className="text-sm text-red-500 font-extralight">
                                ⚠️{errors.email.message}
                            </span>
                        )}
                    </div>

                    <div className="flex flex-col gap-y-1">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            {...register("password", {
                                required: "Este campo es requerido",
                            })}
                            className="bg-[#f1f1f1e7] rounded-md py-2 px-3 border border-[#eeeeeee7]  text-[12.5px] focus:outline-none focus:boder focus:border-[#ccc9c9e7]"
                            placeholder="Password de Registro"
                        />
                        {/**Alerta*/}
                        {errors.password && (
                            <span className="text-sm text-red-500 font-extralight">
                                ⚠️{errors.password.message}
                            </span>
                        )}
                    </div>

                    <button
                        type="submit"
                        className="bg-blue-500 rounded-md text-white w-full p-1 hover:bg-blue-600 active:shadow-inner active:shadow-blue-800"
                    >
                        {" "}
                        Enviar{" "}
                    </button>
                </form>

                <Link to="/auth/register">
                    Si no tienes una cuenta Regístrate
                </Link>
            </section>
        </>
    );
};
