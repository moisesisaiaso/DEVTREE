import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import type { RegisterForm } from "../../types";
import { useAuth } from "../../utils/useAuth";

export const Register = () => {
    const dataRegister = {
        name: "",
        email: "",
        handle: "",
        password: "",
        passwordRepeat: "",
    };

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors },
    } = useForm({ defaultValues: dataRegister }); // para que no me pida tipado hay que pasar el defaulValues

    const navigate = useNavigate();

    //obteniendo campo en tiempo real
    const password = watch("password");

    //custon hook axios request
    const [, createUser] = useAuth();

    //envio de datos
    const onSubmit = async (data: RegisterForm) => {
        delete data.passwordRepeat;

        const res = await createUser("/auth/register", data);
        console.log(res);

        if (res.includes("Error")) return;

        reset(dataRegister);

        setTimeout(() => {
            navigate("/auth/login");
        }, 2000);
    };

    return (
        <>
            <section className="flex flex-col w-full items-center gap-y-4">
                <h1 className="mt-4 font-bold text-2xl">Crear Cuenta</h1>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-y-4 h-auto bg-[#fcfbfb] text-slate-600 py-10 px-4 rounded-md font-semibold w-80"
                >
                    <div className="flex flex-col gap-y-1">
                        <label htmlFor="name" className="">
                            Nombre
                        </label>
                        <input
                            type="text"
                            {...register("name", {
                                required: "Este campo es requerido",
                            })}
                            className="bg-[#f1f1f1e7] rounded-md py-2 px-3 border border-[#eeeeeee7]  text-[12.5px] focus:outline-none focus:boder focus:border-[#ccc9c9e7]"
                            placeholder="Tu Nombre"
                        />
                        {/**Alerta*/}
                        {errors.name && (
                            <span className="text-sm text-red-500 font-extralight">
                                ⚠️{errors.name.message}
                            </span>
                        )}
                    </div>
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
                        <label htmlFor="handle">Handle</label>
                        <input
                            type="text"
                            {...register("handle", {
                                required: "Este campo es requerido",
                                validate: (value) =>
                                    value.length >= 8 && value.length <= 20
                                        ? true
                                        : "Debe tener entre 8 y 20 caracteres",
                            })}
                            className="bg-[#f1f1f1e7] rounded-md py-2 px-3 border border-[#eeeeeee7]  text-[12.5px] focus:outline-none focus:boder focus:border-[#ccc9c9e7]"
                            placeholder="Nombre de Usuario sin espacios"
                        />
                        {/**Alerta*/}
                        {errors.handle && (
                            <span className="text-sm text-red-500 font-extralight">
                                ⚠️{errors.handle.message}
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
                                validate: (value) =>
                                    value.length >= 8 && value.length <= 15
                                        ? true
                                        : "Debe tener entre 8 y 15 caracteres",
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
                    <div className="flex flex-col gap-y-1">
                        <label htmlFor="passwordRepeat">Repetir Password</label>
                        <input
                            id="passwordRepeat"
                            type="password"
                            {...register("passwordRepeat", {
                                required: "Este campo es requerido",
                                validate: (value) =>
                                    password !== value
                                        ? "Los Passwords no son iguales"
                                        : true,
                            })}
                            className="bg-[var(--bg-gray)] rounded-md py-2 px-3 border border-[#eeeeeee7]  text-[12.5px] focus:outline-none focus:boder focus:border-[#ccc9c9e7]"
                            placeholder="Repetir Password"
                        />
                        {/**Alerta*/}
                        {errors.passwordRepeat && (
                            <span className="text-sm text-red-500 font-extralight">
                                ⚠️{errors.passwordRepeat.message}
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

                <nav>
                    <Link to="/auth/login">
                        ¿Ya tienes una cuanta?, Inicia Sesión
                    </Link>
                </nav>
            </section>
        </>
    );
};
