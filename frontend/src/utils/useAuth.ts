import { useState } from "react";
import { axiosApi } from "./axios_Interceptors_Config/axios.request.response";
import { isAxiosError } from "axios";
import type { LoginForm, RegisterForm } from "../types";
import { toast } from "react-toastify";

export type UseApi = [
    string,
    ...Array<(path: string, data: any) => Promise<any>>
];

export const useAuth = (): UseApi => {
    const [result, setResult] = useState("");

    const createUser = async (path: string, data: RegisterForm) => {
        try {
            const res = await axiosApi.post(path, data);
            setResult(res.data.message);

            //notificacion con toastify
            toast.success(res.data.message, {
                position: "top-right",
                autoClose: 2000,
                theme: "light",
            });

            return res.data.message;
        } catch (error) {
            if (isAxiosError(error)) {
                setResult(`Error: ${error.response?.data.error}`);

                //notificacion con toastify
                toast.success(error.response?.data.error, {
                    position: "top-right",
                    autoClose: 2000,
                    theme: "light",
                });

                return `Error: ${error.response?.data.error}`;
            }
        }
    };
    const loginUser = async (path: string, data: LoginForm) => {
        try {
            const res = await axiosApi.post(path, data);
            setResult(res.data.message);
            // guardamos el token en local storage
            localStorage.setItem("ACCESS_TOKEN", res.data.accessToken);

            //notificacion con toastify
            toast.success(res.data.message, {
                position: "top-right",
                autoClose: 2000,
                theme: "dark",
            });

            return res.data.message;
        } catch (error: any) {
            const axiosError = error?.response.data;
            console.log(error);
            if (axiosError.error) {
                setResult(`Error: ${error.response?.data.error}`);

                //notificacion con toastify
                toast.error("Credenciales inválidas", {
                    position: "top-right",
                    autoClose: 2000,
                    theme: "dark",
                });

                return `Error: ${error.response?.data.error}`;
            } else if (axiosError.errors.password) {
                setResult(`Error: ${axiosError.errors.password.msg}`);

                //notificacion con toastify
                toast.error("Credenciales inválidas", {
                    position: "top-right",
                    autoClose: 2000,
                    theme: "dark",
                });
                return `Error: ${axiosError.errors.password.msg}`;
            }
        }
    };

    return [result, createUser, loginUser];
};
